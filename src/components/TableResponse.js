import React from "react";

export default function TableResponse({ structured }) {
  if (!structured) return null;
  const { columns = [], rows = [] } = structured;

  return (
    <div className="overflow-auto border rounded-md dark:border-gray-700">
      <table className="min-w-full">
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th key={i} className="text-left px-3 py-2 bg-gray-100 dark:bg-gray-900/50 border-b dark:border-gray-700">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className={ri % 2 ? "bg-white dark:bg-gray-800" : "bg-gray-50 dark:bg-gray-900/10"}>
              {r.map((cell, ci) => (
                <td key={ci} className="px-3 py-2 border-b dark:border-gray-700 break-words">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
