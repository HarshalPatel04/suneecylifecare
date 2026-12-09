"use client";

import { useState } from "react";

export default function Accordion({ data, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border rounded-2xl mb-5 overflow-hidden">

      {/* Header */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center px-5 py-4 bg-[#F6FBFF]"
      >
        <h3 className="font-semibold text-[#162D97]">{data.title}</h3>
        <span className="text-2xl font-bold">{open ? "−" : "+"}</span>
      </button>

      {/* Body */}
      {open && (
        <div className="bg-white">
          {data.items.length === 0 ? (
            <p className="p-4 text-gray-500 text-sm">Products coming soon...</p>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-[#8ED3F4] text-left">
                <tr>
                  <th className="p-3 w-16">No.</th>
                  <th className="p-3">Generic Name / Dosage Form</th>
                  <th className="p-3 w-40">Strength</th>
                </tr>
              </thead>

              <tbody>
                {data.items.map((item, i) => (
                  <tr key={i} className="border-b">
                    <td className="p-3">{String(i + 1).padStart(2, "0")}</td>
                    <td className="p-3">{item.name}</td>
                    <td className="p-3">{item.strength}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
