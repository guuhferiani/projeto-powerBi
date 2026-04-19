import React from 'react';
import { Bell, Search, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 ml-64">
      <div className="max-w-md w-full">
        <div className="relative flex items-center w-full h-10 rounded-lg focus-within:shadow-lg bg-slate-100 overflow-hidden transition-all">
          <div className="grid place-items-center h-full w-12 text-slate-400">
            <Search size={18} />
          </div>
          <input
            className="peer h-full w-full outline-none text-sm text-slate-700 bg-slate-100 pr-2"
            type="text"
            id="search"
            placeholder="Pesquisar relatórios, gráficos..." /> 
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
          <Bell size={20} />
          <span className="absolute top-1 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        <div className="flex items-center gap-3 border-l border-slate-200 pl-6 cursor-pointer">
          <div className="w-9 h-9 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-bold">
            G
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-slate-700">Comercial</span>
            <span className="text-xs text-slate-500">Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}
