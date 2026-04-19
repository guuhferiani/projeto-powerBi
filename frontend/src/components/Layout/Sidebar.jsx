import React from 'react';
import { Home, PieChart, TrendingUp, Settings, FileText, ChevronRight } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen fixed top-0 left-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center text-white font-bold">
          BI
        </div>
        <h1 className="text-xl font-bold text-white tracking-wide shadow-sm">Antigravity</h1>
      </div>
      
      <div className="mt-8 flex-1 px-4">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">Menu Principal</p>
        <nav className="flex flex-col gap-2">
          <SidebarItem icon={<Home size={20} />} label="Dashboard" active />
          <SidebarItem icon={<TrendingUp size={20} />} label="Vendas" />
          <SidebarItem icon={<PieChart size={20} />} label="Categorias" />
          <SidebarItem icon={<FileText size={20} />} label="Relatórios" />
        </nav>
      </div>

      <div className="p-4 border-t border-slate-800">
        <SidebarItem icon={<Settings size={20} />} label="Configurações" />
      </div>
    </aside>
  );
}

function SidebarItem({ icon, label, active }) {
  return (
    <div className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all duration-200 group ${active ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50 hover:text-white'}`}>
      <div className="flex items-center gap-3">
        <div className={`${active ? 'text-teal-400' : 'text-slate-500 group-hover:text-teal-400'}`}>
          {icon}
        </div>
        <span className="font-medium text-sm">{label}</span>
      </div>
      {active && <ChevronRight size={16} className="text-teal-500" />}
    </div>
  );
}
