import React from "react";

const categories = [
  { id: 1, name: "Ferramentas Manuais", color: "bg-blue-100", image: "🛠️" },
  { id: 2, name: "Elétrica & Fios", color: "bg-yellow-100", image: "🔌" },
  { id: 3, name: "Ferragens", color: "bg-orange-100", image: "🔩" },
  { id: 4, name: "Pintura & Cor", color: "bg-pink-100", image: "🖌️" },
  { id: 5, name: "Hidráulica", color: "bg-cyan-100", image: "🚿" },
  { id: 6, name: "Segurança / EPI", color: "bg-green-100", image: "🦺" },
  { id: 7, name: "Jardinagem", color: "bg-emerald-100", image: "🌳" },
  { id: 8, name: "Iluminação", color: "bg-purple-100", image: "💡" },
];

export default function SearchPage() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <h2 className="text-xl font-bold">Categorias</h2>

      <div className="grid grid-cols-2 gap-4">
        {categories.map((category) => (
          <div
            key={category.id}
            className={`${category.color} flex h-24 flex-col justify-between rounded-xl p-3 transition-transform active:scale-95`}
          >
            <span className="text-sm font-bold text-gray-800">{category.name}</span>
            <div className="self-end text-3xl">{category.image}</div>
          </div>
        ))}
      </div>

      <div className="mt-4">
        <h3 className="mb-4 text-lg font-bold">Buscas recentes</h3>
        <div className="flex flex-wrap gap-2">
          {["Chave de fenda", "Furadeira Bosch", "Parafuso sextavado", "Lixa ferro"].map((term) => (
            <div
              key={term}
              className="rounded-full border border-gray-200 px-4 py-2 text-sm text-gray-600"
            >
              {term}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
