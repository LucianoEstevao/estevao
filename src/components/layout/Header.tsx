import React from "react";
import { ChevronDown, Search, MapPin } from "lucide-react";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 flex w-full flex-col bg-white px-4 py-3 shadow-sm">
      <div className="flex items-center gap-1 mb-3">
        <MapPin size={18} className="text-red-600" />
        <div className="flex items-center gap-1">
          <span className="text-sm font-bold">Rua das Ferramentas, 123</span>
          <ChevronDown size={14} className="text-red-600" />
        </div>
      </div>

      <div className="relative flex w-full items-center">
        <div className="absolute left-3 text-gray-400">
          <Search size={18} />
        </div>
        <input
          type="text"
          placeholder="Buscar ferramentas ou peças"
          className="w-full rounded-lg bg-gray-100 py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-1 focus:ring-red-600/20"
        />
      </div>
    </header>
  );
};

export default Header;
