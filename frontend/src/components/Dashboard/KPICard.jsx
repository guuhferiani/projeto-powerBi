import React from 'react';

export default function KPICard({ title, value, icon, format = 'number' }) {
  
  const formattedValue = () => {
    if (format === 'currency') {
      return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    }
    if (format === 'percent') {
      return new Intl.NumberFormat('pt-BR', { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 2 }).format(value / 100);
    }
    return new Intl.NumberFormat('pt-BR').format(value);
  };
  
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between group hover:shadow-md hover:border-teal-100 transition-all duration-300 relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-teal-400 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      
      <div className="flex justify-between items-start mb-6">
        <div className="p-3 bg-slate-50 text-teal-600 rounded-xl group-hover:bg-teal-50 group-hover:text-teal-700 transition-colors shadow-sm border border-slate-100">
          {icon}
        </div>
      </div>
      
      <div>
        <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">{title}</h3>
        <p className="text-3xl font-extrabold text-slate-800 tracking-tight">
          {formattedValue()}
        </p>
      </div>
    </div>
  );
}
