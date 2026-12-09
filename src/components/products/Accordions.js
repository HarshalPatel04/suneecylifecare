"use client";

import { useState } from "react";

export default function Accordions({ data }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-4">
      {Object.entries(data).map(([title, items], index) => (
        <div
          key={title}
          className="bg-[#F4FBFF] border rounded-2xl overflow-hidden"
        >
          {/* Header */}
          <button
            onClick={() =>
              setOpenIndex(openIndex === index ? null : index)
            }
            className="w-full flex justify-between items-center p-5 text-left"
          >
            <div className="flex items-center gap-4">
              <span className="bg-[#162D97] text-white w-10 h-10 flex items-center justify-center rounded-lg text-xl">
                {openIndex === index ? "−" : "+"}
              </span>
              <h3 className="text-lg font-bold text-[#162D97]">
                {title}
              </h3>
            </div>
          </button>

          {/* Content */}
          {openIndex === index && (
            <div className="bg-white m-4 rounded-xl overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-sky-300 text-left">
                  <tr>
                    <th className="p-3 w-12">No.</th>
                    <th className="p-3">Generic Name / Dosage Form</th>
                    <th className="p-3">Strength</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, i) => (
                    <tr
                      key={i}
                      className="border-b last:border-none"
                    >
                      <td className="p-3">{String(i + 1).padStart(2, "0")}</td>
                      <td className="p-3">{item.name}</td>
                      <td className="p-3">{item.strength}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
