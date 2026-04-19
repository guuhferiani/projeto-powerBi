import React, { useMemo } from 'react';

export default function Filters({ data, filters, setFilters }) {
  // Extract unique sorted options from the base data dynamically
  const options = useMemo(() => {
    return {
      ano: [...new Set(data.map(item => item.ano))].filter(Boolean).sort(),
      pais: [...new Set(data.map(item => item.pais))].filter(Boolean).sort(),
      fabricante: [...new Set(data.map(item => item.fabricante))].filter(Boolean).sort(),
      categoria: [...new Set(data.map(item => item.categoria))].filter(Boolean).sort(),
      produto: [...new Set(data.map(item => item.produto))].filter(Boolean).sort()
    };
  }, [data]);

  const handleChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const FilterSelect = ({ label, id, optionsList }) => (
    <div className="flex flex-col gap-1 flex-1 min-w-[140px]">
      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{label}</label>
      <select 
        className="bg-white border text-sm border-slate-200 text-slate-700 rounded-lg px-3 py-2 outline-none hover:border-teal-300 focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 transition-all cursor-pointer shadow-sm appearance-none"
        value={filters[id] || 'Todos'}
        onChange={(e) => handleChange(id, e.target.value)}
      >
        <option value="Todos">Todos</option>
        {optionsList.map(opt => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );

  const hasActiveFilters = Object.values(filters).some(val => val !== 'Todos');

  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 mb-6 flex flex-wrap gap-4 items-end">
      <FilterSelect label="Ano" id="ano" optionsList={options.ano} />
      <FilterSelect label="País" id="pais" optionsList={options.pais} />
      <FilterSelect label="Fabricante" id="fabricante" optionsList={options.fabricante} />
      <FilterSelect label="Categoria" id="categoria" optionsList={options.categoria} />
      <FilterSelect label="Produto" id="produto" optionsList={options.produto} />
      
      {hasActiveFilters && (
        <button 
          onClick={() => setFilters({ ano: 'Todos', pais: 'Todos', fabricante: 'Todos', categoria: 'Todos', produto: 'Todos' })}
          className="text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors px-4 py-2 hover:bg-teal-50 rounded-lg h-9 mb-[1px]"
        >
          Limpar
        </button>
      )}
    </div>
  );
}
