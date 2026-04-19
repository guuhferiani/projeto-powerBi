import React, { useCallback, useState } from 'react';
import { UploadCloud, File, AlertCircle, Database } from 'lucide-react';
import * as xlsx from 'xlsx';
import { normalizeData } from '../../utils/dataProcessor';

export default function FileUploader({ onDataLoaded }) {
  const [isHovered, setIsHovered] = useState(false);
  const [error, setError] = useState(null);

  const processFile = (file) => {
    setError(null);
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = xlsx.read(data, { type: 'array' });
        
        // Get first sheet
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        
        // Convert to json
        const jsonData = xlsx.utils.sheet_to_json(worksheet, { defval: null });
        
        if (jsonData.length === 0) {
          throw new Error("A planilha está vazia.");
        }
        
        const { normalizedData, error: processError } = normalizeData(jsonData);
        
        if (processError) {
          throw new Error(processError);
        }
        
        if (normalizedData.length === 0) {
          throw new Error("Nenhum dado válido encontrado para exibição.");
        }
        
        onDataLoaded(normalizedData, file.name);
      } catch (err) {
        console.error(err);
        setError("Erro ao ler o arquivo: " + err.message);
      }
    };
    
    reader.onerror = () => {
      setError("Erro ao abrir o arquivo.");
    };

    if (file) {
      if (file.name.match(/\.(xlsx|xls|csv)$/)) {
        reader.readAsArrayBuffer(file);
      } else if (file.name.match(/\.(json)$/)) {
         const jsonReader = new FileReader();
         jsonReader.onload = (e) => {
           try {
             const parsed = JSON.parse(e.target.result);
             const arr = Array.isArray(parsed) ? parsed : [parsed];
             
             const { normalizedData, error: processError } = normalizeData(arr);
             if (processError) throw new Error(processError);
             
             onDataLoaded(normalizedData, file.name);
           } catch(err) {
             setError(err.message || "Arquivo JSON inválido.");
           }
         };
         jsonReader.readAsText(file);
      } else {
        setError("Formato não suportado. Use .xlsx, .csv ou .json");
      }
    }
  };

  const [isLoadingCorporate, setIsLoadingCorporate] = useState(false);

  const fetchCorporateData = async () => {
    setIsLoadingCorporate(true);
    setError(null);
    try {
      const response = await fetch('/base/master_dataset.json');
      if (!response.ok) throw new Error("Banco de dados não encontrado no servidor.");
      
      const jsonData = await response.json();
      const { normalizedData, error: processError } = normalizeData(jsonData);
      
      if (processError) throw new Error(processError);
      
      onDataLoaded(normalizedData, "Vendas_Corporativas_BiDimensions.json");
    } catch (err) {
      console.error(err);
      setError("Falha ao conectar no banco base: " + err.message);
    } finally {
      setIsLoadingCorporate(false);
    }
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsHovered(false);
    const file = e.dataTransfer.files[0];
    processFile(file);
  }, []);

  const handleChange = (e) => {
    const file = e.target.files[0];
    processFile(file);
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mt-6 flex flex-col items-center justify-center min-h-[300px]">
      <div 
        onDragOver={(e) => { e.preventDefault(); setIsHovered(true); }}
        onDragLeave={() => setIsHovered(false)}
        onDrop={handleDrop}
        className={`w-full max-w-2xl border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-all ${isHovered ? 'border-teal-500 bg-teal-50' : 'border-slate-300 bg-slate-50 hover:bg-slate-100'}`}
      >
        <div className={`p-4 rounded-full mb-4 ${isHovered ? 'bg-teal-100 text-teal-600' : 'bg-slate-200 text-slate-500'}`}>
          <UploadCloud size={32} />
        </div>
        <h3 className="text-lg font-semibold text-slate-800 mb-2">Importar base de dados</h3>
        <p className="text-slate-500 text-sm mb-6 text-center">Arraste e solte seu arquivo .xlsx, .csv ou .json aqui<br/>ou clique para procurar no seu computador.</p>
        
        <label className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-lg cursor-pointer transition-colors font-medium text-sm shadow-md">
          Procurar Arquivo
          <input type="file" className="hidden" accept=".xlsx, .xls, .csv, .json" onChange={handleChange} />
        </label>
      </div>

      {error && (
        <div className="mt-6 flex items-center gap-2 text-red-600 bg-red-50 px-4 py-3 rounded-lg">
          <AlertCircle size={18} />
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}
      
      <div className="mt-8 flex gap-6 text-xs text-slate-400">
        <div className="flex items-center gap-2"><File size={16} /> Suporta Excel (.xlsx)</div>
        <div className="flex items-center gap-2"><File size={16} /> Suporta CSV (.csv)</div>
        <div className="flex items-center gap-2"><File size={16} /> Suporta JSON (.json)</div>
      </div>

      <div className="w-full max-w-2xl mt-8 pt-6 border-t border-slate-200">
        <h4 className="text-sm font-semibold text-slate-500 mb-4 text-center">Ou conecte-se ao ecossistema da pasta local "base"</h4>
        <div className="flex justify-center">
          <button 
            onClick={fetchCorporateData}
            disabled={isLoadingCorporate}
            className="flex items-center gap-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-6 py-2.5 rounded-xl transition-all font-medium text-sm border border-indigo-200 shadow-sm disabled:opacity-50"
          >
            {isLoadingCorporate ? <Database size={16} className="animate-bounce" /> : <Database size={16} />}
            {isLoadingCorporate ? 'Extraindo e Sincronizando (137k+ Linhas)...' : 'Conectar Modelo "Bi Dimensions"'}
          </button>
        </div>
      </div>
    </div>
  );
}
