import React from "react";
import Image from "next/image";
import { Star, Clock } from "lucide-react";
import Link from "next/link";

const categories = [
  { id: 1, name: "Parafusos", icon: "🔩" },
  { id: 2, name: "Elétrica", icon: "💡" },
  { id: 3, name: "Pintura", icon: "🎨" },
  { id: 4, name: "EPIs", icon: "🦺" },
  { id: 5, name: "Ferramentas", icon: "🛠️" },
  { id: 6, name: "Hidráulica", icon: "🚰" },
  { id: 7, name: "Solda", icon: "🔥" },
  { id: 8, name: "Jardim", icon: "🌿" },
];

const featuredStores = [
  {
    id: 1,
    name: "Central das Ferragens",
    rating: 4.8,
    category: "Geral",
    distance: "1.2 km",
    deliveryTime: "25-35 min",
    deliveryFee: "R$ 5,90",
    image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Mundo do Parafuso",
    rating: 4.9,
    category: "Fixação",
    distance: "0.5 km",
    deliveryTime: "15-25 min",
    deliveryFee: "Grátis",
    image: "https://images.unsplash.com/photo-1586864387917-f53bc2644343?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Eletro-Mais",
    rating: 4.7,
    category: "Elétrica",
    distance: "2.5 km",
    deliveryTime: "40-50 min",
    deliveryFee: "R$ 8,00",
    image: "https://images.unsplash.com/photo-1558350315-8aa00e8e4590?w=400&h=400&fit=crop",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-6 p-4">
      {/* Banner */}
      <div className="h-32 w-full overflow-hidden rounded-xl bg-red-600 relative">
        <div className="absolute inset-0 flex items-center justify-between px-6">
          <div className="text-white">
            <h3 className="text-xl font-bold">Entrega Rápida</h3>
            <p className="text-sm opacity-90">Peças em até 30 min</p>
          </div>
          <div className="text-4xl">🚚💨</div>
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-4 gap-4">
        {categories.map((category) => (
          <div key={category.id} className="flex flex-col items-center gap-2">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-2xl shadow-sm">
              {category.icon}
            </div>
            <span className="text-[11px] font-medium text-gray-600">{category.name}</span>
          </div>
        ))}
      </div>

      {/* Featured Stores */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Lojas em destaque</h2>
          <span className="text-xs font-semibold text-red-600">Ver todas</span>
        </div>

        <div className="flex flex-col gap-6">
          {featuredStores.map((store) => (
            <Link href={`/product/${store.id}`} key={store.id} className="flex gap-4 border-b border-gray-100 pb-4">
              <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-gray-200">
                <Image
                  src={store.image}
                  alt={store.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-between py-0.5">
                <div>
                  <h3 className="font-bold text-gray-800">{store.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Star size={12} className="fill-yellow-400 text-yellow-400" />
                    <span className="font-bold text-yellow-600">{store.rating}</span>
                    <span>•</span>
                    <span>{store.category}</span>
                    <span>•</span>
                    <span>{store.distance}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock size={12} />
                    <span>{store.deliveryTime}</span>
                  </div>
                  <span className="text-green-600 font-medium">{store.deliveryFee}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
