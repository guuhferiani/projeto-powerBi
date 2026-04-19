import React, { useState, useMemo } from 'react';
import { DollarSign, ShoppingBag, TrendingUp, Percent, RefreshCw, Activity } from 'lucide-react';

import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import KPICard from './components/Dashboard/KPICard';
import SalesChart from './components/Dashboard/SalesChart';
import CategoryChart from './components/Dashboard/CategoryChart';
import ProductRanking from './components/Dashboard/ProductRanking';
import FileUploader from './components/Dashboard/FileUploader';
import Filters from './components/Dashboard/Filters';
import DistributionChart from './components/Dashboard/DistributionChart';

import { computeKPIs, generateChartData } from './utils/dataProcessor';

const initialFilters = { ano: 'Todos', pais: 'Todos', fabricante: 'Todos', categoria: 'Todos', produto: 'Todos' };

function App() {
  const [data, setData] = useState([]);
  const [fileName, setFileName] = useState('');
  const [filters, setFilters] = useState(initialFilters);

  // Apply sequential filters to base data
  const filteredData = useMemo(() => {
    if (data.length === 0) return [];
    
    return data.filter(item => {
      const matchAno = filters.ano === 'Todos' || item.ano === filters.ano;
      const matchPais = filters.pais === 'Todos' || item.pais === filters.pais;
      const matchFabricante = filters.fabricante === 'Todos' || item.fabricante === filters.fabricante;
      const matchCategoria = filters.categoria === 'Todos' || item.categoria === filters.categoria;
      const matchProduto = filters.produto === 'Todos' || item.produto === filters.produto;
      
      return matchAno && matchPais && matchFabricante && matchCategoria && matchProduto;
    });
  }, [data, filters]);

  // Memoizing derived KPI and Charts metrics from FILTERED data
  const { kpis, charts } = useMemo(() => {
    if (filteredData.length === 0) return { kpis: null, charts: null };
    return {
      kpis: computeKPIs(filteredData),
      charts: generateChartData(filteredData)
    };
  }, [filteredData]);

  const handleDataLoaded = (parsedData, name) => {
    setData(parsedData);
    setFileName(name);
    setFilters(initialFilters);
  };

  const handleClearData = () => {
    setData([]);
    setFileName('');
    setFilters(initialFilters);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        
        <main className="p-8 pb-12 ml-64 flex-1">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-1">Resumo de Negócios</h2>
                <p className="text-sm text-slate-500">Visão geral do desempenho de vendas com filtros globais interativos.</p>
              </div>
              
              {data.length > 0 && (
                <div className="flex items-center gap-4">
                  <div className="hidden sm:flex text-sm text-slate-500 bg-white border border-slate-200 px-4 py-2 rounded-lg items-center gap-2 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                    <span>Arquivo atual: <strong className="text-slate-800 truncate max-w-[200px] inline-block align-bottom">{fileName}</strong></span>
                  </div>
                  <button 
                    onClick={handleClearData}
                    className="flex items-center gap-2 px-4 py-2 bg-white text-sm font-medium text-slate-600 rounded-lg shadow-sm border border-slate-200 hover:bg-slate-50 hover:text-red-500 transition-colors"
                  >
                    <RefreshCw size={16} />
                    Zerar Dados
                  </button>
                </div>
              )}
            </div>

            {data.length === 0 ? (
              <FileUploader onDataLoaded={handleDataLoaded} />
            ) : (
              <div className="space-y-6 slide-up-anim">
                {/* Global Filters */}
                <Filters data={data} filters={filters} setFilters={setFilters} />

                {filteredData.length === 0 ? (
                  <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
                    <h3 className="text-xl font-bold text-slate-700 mb-2">Nenhum dado encontrado</h3>
                    <p className="text-slate-500">A combinação atual de filtros não retornou nenhum resultado. Tente remover alguns filtros para ver os dados.</p>
                    <button onClick={() => setFilters(initialFilters)} className="mt-4 px-4 py-2 bg-teal-50 text-teal-600 font-medium rounded-lg hover:bg-teal-100 transition-colors">
                      Limpar Filtros
                    </button>
                  </div>
                ) : (
                  <>
                    {/* KPIs */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <KPICard 
                        title="Total Vendido" 
                        value={kpis.totalRevenue} 
                        format="currency"
                        icon={<DollarSign size={24} />} 
                      />
                      <KPICard 
                        title="Vendas Realizadas" 
                        value={kpis.totalOrders} 
                        format="number"
                        icon={<ShoppingBag size={24} />} 
                      />
                      <KPICard 
                        title="Lucro Total" 
                        value={kpis.totalProfit} 
                        format="currency"
                        icon={<TrendingUp size={24} />} 
                      />
                      <KPICard 
                        title="Margem de Lucro" 
                        value={kpis.profitMargin} 
                        format="percent"
                        icon={<Percent size={24} />} 
                      />
                    </div>

                    {/* Gráficos Linha 1 */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-2">
                        <SalesChart data={charts.yearlyChart} />
                      </div>
                      <div>
                        <ProductRanking data={charts.productRankingChart} />
                      </div>
                    </div>

                    {/* Gráficos Linha 2 (Distribuição e Categoria) */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div>
                        <DistributionChart data={charts.countryChart} title="Vendas por País" />
                      </div>
                      <div>
                        <DistributionChart data={charts.manufacturerChart} title="Vendas por Fabricante" />
                      </div>
                      <div>
                        <CategoryChart data={charts.categoryChart} title="Vendas por Categoria" />
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
