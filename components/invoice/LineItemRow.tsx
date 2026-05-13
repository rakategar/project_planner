"use client";
import { LineItem } from "@/types";
import { formatIDR } from "@/lib/formatters";
import { Trash2 } from "lucide-react";

interface LineItemRowProps {
  item: LineItem;
  onChange: (updated: LineItem) => void;
  onRemove: () => void;
  index: number;
}

export function LineItemRow({ item, onChange, onRemove, index }: LineItemRowProps) {
  const update = (field: keyof LineItem, value: string | number) => {
    const updated = { ...item, [field]: value };
    if (field === "qty" || field === "hargaSatuan") {
      updated.subtotal = Number(updated.qty) * Number(updated.hargaSatuan);
    }
    onChange(updated);
  };

  return (
    <tr className="border-b border-gray-100 last:border-0">
      <td className="py-2 pr-2 text-sm text-gray-500 w-8">{index + 1}</td>
      <td className="py-2 pr-2">
        <input
          type="text"
          value={item.deskripsi}
          onChange={(e) => update("deskripsi", e.target.value)}
          placeholder="Deskripsi layanan"
          className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]"
        />
      </td>
      <td className="py-2 pr-2 w-20">
        <input
          type="number"
          min="1"
          value={item.qty}
          onChange={(e) => update("qty", Number(e.target.value))}
          className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-center focus:outline-none focus:ring-2 focus:ring-[#FFC107]"
        />
      </td>
      <td className="py-2 pr-2 w-36">
        <input
          type="number"
          min="0"
          value={item.hargaSatuan}
          onChange={(e) => update("hargaSatuan", Number(e.target.value))}
          className="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]"
        />
      </td>
      <td className="py-2 pr-2 w-36 text-sm text-right font-medium text-[#1E3A5F]">
        {formatIDR(item.subtotal)}
      </td>
      <td className="py-2 w-8 text-right">
        <button
          type="button"
          onClick={onRemove}
          className="text-gray-400 hover:text-red-500 transition-colors"
        >
          <Trash2 size={16} />
        </button>
      </td>
    </tr>
  );
}
