import React, { useState } from "react";

export type Column<T> = {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
};

type DataTableProps<T> = {
  data: T[];
  columns: Column<T>[];
  selectable?: boolean;
  multiple?: boolean;
  loading?: boolean;
  onRowSelect?: (rows: T[]) => void;
};

function DataTable<T extends { id: number }>({
  data,
  columns,
  selectable,
  multiple,
  loading = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [selectedRows, setSelectedRows] = useState<T[]>([]);
  const [sortConfig, setSortConfig] = useState<{ key: keyof T; direction: "asc" | "desc" } | null>(null);

  if (loading) {
    return (
      <div className="w-full text-center py-10 text-gray-500">
        Loading...
      </div>
    );
  }

  // sorting
  const sortedData = React.useMemo(() => {
    if (!sortConfig) return data;
    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);

  const handleSort = (col: Column<T>) => {
    if (!col.sortable) return;
    setSortConfig((prev) =>
      prev && prev.key === col.dataIndex
        ? { key: col.dataIndex, direction: prev.direction === "asc" ? "desc" : "asc" }
        : { key: col.dataIndex, direction: "asc" }
    );
  };

  const handleSelect = (row: T) => {
    let updated: T[] = [];
    if (multiple) {
      updated = selectedRows.includes(row)
        ? selectedRows.filter((r) => r !== row)
        : [...selectedRows, row];
    } else {
      updated = [row];
    }
    setSelectedRows(updated);
    onRowSelect?.(updated);
  };

  return (
    <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
      <thead className="bg-gray-200">
        <tr>
          {selectable && <th className="p-2">Select</th>}
          {columns.map((col) => (
            <th
              key={col.key}
              className={`p-2 text-left ${col.sortable ? "cursor-pointer hover:bg-gray-300" : ""}`}
              onClick={() => handleSort(col)}
            >
              {col.title}
              {sortConfig?.key === col.dataIndex && (
                <span className="ml-1">{sortConfig.direction === "asc" ? "▲" : "▼"}</span>
              )}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sortedData.map((row) => {
          const isSelected = selectedRows.includes(row);
          return (
            <tr
              key={row.id}
              className={`border-t hover:bg-gray-100 ${isSelected ? "bg-blue-100" : ""}`}
            >
              {selectable && (
                <td className="p-2">
                  <input
                    type={multiple ? "checkbox" : "radio"}
                    checked={isSelected}
                    onChange={() => handleSelect(row)}
                  />
                </td>
              )}
              {columns.map((col) => (
                <td key={col.key} className="p-2">
                  {String(row[col.dataIndex])}
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default DataTable;
