import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ProductRanking({ data }) {
  if (!data || data.length === 0) return <div className="h-72 flex items-center justify-center text-slate-400">Nenhum dado para exibir</div>;

  // It's a top 10 list that needs to be reversed so the highest is at the top of the bar chart natively
  // since Recharts drawn from bottom to top in layout=vertical.
  const chartData = [...data].reverse();

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-96 hover:shadow-md transition-shadow">
      <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Top 10 Produtos (Ranking)</h3>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 10, left: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 11, fontWeight: 500}} width={110} />
          <Tooltip 
            cursor={{fill: '#f8fafc'}}
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            formatter={(value) => [`R$ ${value.toLocaleString('pt-BR')}`, 'Receita']}
          />
          <Bar dataKey="value" fill="#f59e0b" radius={[0, 4, 4, 0]} barSize={16} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
