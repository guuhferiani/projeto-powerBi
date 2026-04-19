import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function CategoryChart({ data, title }) {
  if (!data || data.length === 0) return <div className="h-72 flex items-center justify-center text-slate-400">Nenhum dado para exibir</div>;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-96 hover:shadow-md transition-shadow">
      <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={data} layout="horizontal" margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} dy={10} angle={-35} textAnchor="end" />
          <YAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} tickFormatter={(val) => `R$${(val/1000).toFixed(0)}k`} />
          <Tooltip 
            cursor={{fill: '#f8fafc'}}
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            formatter={(value) => [`R$ ${value.toLocaleString('pt-BR')}`, 'Receita']}
          />
          <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={45} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
