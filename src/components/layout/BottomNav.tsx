import React from "react";
import { Home, Search, User, ClipboardList } from "lucide-react";
import Link from "next/link";

const BottomNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t bg-white px-4 pb-2 md:hidden">
      <Link href="/" className="flex flex-col items-center gap-1 text-red-600">
        <Home size={20} />
        <span className="text-[10px] font-medium">Início</span>
      </Link>
      <Link href="/search" className="flex flex-col items-center gap-1 text-gray-500 hover:text-red-600">
        <Search size={20} />
        <span className="text-[10px] font-medium">Busca</span>
      </Link>
      <Link href="/orders" className="flex flex-col items-center gap-1 text-gray-500 hover:text-red-600">
        <ClipboardList size={20} />
        <span className="text-[10px] font-medium">Pedidos</span>
      </Link>
      <Link href="/profile" className="flex flex-col items-center gap-1 text-gray-500 hover:text-red-600">
        <User size={20} />
        <span className="text-[10px] font-medium">Perfil</span>
      </Link>
    </nav>
  );
};

export default BottomNav;
