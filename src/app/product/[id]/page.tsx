import React from "react";
import { ChevronLeft, Share, Heart, Clock, Star } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function ProductPage() {
  return (
    <div className="flex flex-col bg-white">
      {/* Header Image */}
      <div className="relative h-64 w-full bg-gray-200">
        <Image
          src="https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&h=600&fit=crop"
          alt="Furadeira de Impacto"
          fill
          className="object-cover"
        />
        <div className="absolute top-4 flex w-full justify-between px-4">
          <Link href="/" className="rounded-full bg-white p-2 shadow-md">
            <ChevronLeft size={20} />
          </Link>
          <div className="flex gap-2">
            <div className="rounded-full bg-white p-2 shadow-md">
              <Share size={20} />
            </div>
            <div className="rounded-full bg-white p-2 shadow-md">
              <Heart size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col p-4">
        <h1 className="text-2xl font-bold">Furadeira de Impacto 1/2&quot; 600W Bosch</h1>
        <p className="mt-1 text-sm text-gray-500">Garantia de 12 meses pelo fabricante</p>

        <div className="mt-4 flex items-center justify-between border-y border-gray-100 py-4">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-gray-900">R$ 349,90</span>
            <span className="text-xs text-green-600 font-medium">Em até 10x sem juros</span>
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1 text-sm font-bold text-yellow-600">
              <Star size={16} className="fill-yellow-400 text-yellow-400" />
              <span>4.9</span>
            </div>
            <span className="text-xs text-gray-400 underline">243 avaliações</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4">
          <h2 className="text-lg font-bold">Informações de Entrega</h2>
          <div className="flex items-center gap-3 rounded-lg border border-gray-100 p-3">
            <div className="rounded-full bg-red-50 p-2 text-red-600">
              <Clock size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold">Hoje, 30 - 45 min</span>
              <span className="text-xs text-gray-500">Entrega rápida disponível</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 pb-24">
          <h2 className="text-lg font-bold">Descrição</h2>
          <p className="text-sm leading-relaxed text-gray-600">
            A Furadeira de Impacto Bosch GSB 450 RE possui o motor mais potente da categoria (450 W), é leve e compacta, com apenas 1,2 kg. Perfura alvenaria, madeira e metal com facilidade.
          </p>
        </div>
      </div>

      {/* Add to Cart Fixed Bottom */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center border-t bg-white p-4 md:static md:border-none">
        <div className="mx-auto flex w-full max-w-md items-center gap-4">
          <div className="flex items-center gap-4 rounded-lg border border-gray-200 px-4 py-2">
            <button className="text-xl font-bold text-red-600">-</button>
            <span className="font-bold">1</span>
            <button className="text-xl font-bold text-red-600">+</button>
          </div>
          <button className="flex-1 rounded-lg bg-red-600 py-3 font-bold text-white transition-colors active:bg-red-700">
            Adicionar ao carrinho
          </button>
        </div>
      </div>
    </div>
  );
}
