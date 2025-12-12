import { useState, useMemo } from "react";

interface Session {
  id: number;
  lesson_name: string;
  teacher: string;
  date: string;
  status: string;
}

export default function SubjectPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const sessions: Session[] = [
    { id: 1, lesson_name: "Toán cao cấp", teacher: "Nguyễn Văn A", date: "2025-02-10", status: "Hoàn thành" },
    { id: 2, lesson_name: "Lập trình Web", teacher: "Trần Thị B", date: "2025-02-12", status: "Đang học" },
    { id: 3, lesson_name: "Giải tích 1", teacher: "Phạm Văn C", date: "2025-02-15", status: "Sắp diễn ra" },
  ];

  const filtered = useMemo(() => {
    return sessions.filter((s) =>
      s.lesson_name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const sorted = useMemo(() => {
    if (!sortField) return filtered;
    return [...filtered].sort((a, b) => {
      const valA = (a as any)[sortField].toLowerCase();
      const valB = (b as any)[sortField].toLowerCase();
      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
  }, [filtered, sortField, sortOrder]);

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-orange-700">Quản lý môn học</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Tìm kiếm môn học..."
        className="p-3 mb-6 w-full max-w-md border rounded-lg shadow-sm focus:outline-none focus:border-orange-600"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Table */}
      <div className="overflow-x-auto bg-white p-6 rounded-xl shadow-lg">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-200 text-gray-700">
              <th className="p-3 cursor-pointer" onClick={() => handleSort("lesson_name")}>Môn học</th>
              <th className="p-3 cursor-pointer" onClick={() => handleSort("teacher")}>Giảng viên</th>
              <th className="p-3 cursor-pointer" onClick={() => handleSort("date")}>Ngày học</th>
              <th className="p-3 cursor-pointer" onClick={() => handleSort("status")}>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((s) => (
              <tr key={s.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{s.lesson_name}</td>
                <td className="p-3">{s.teacher}</td>
                <td className="p-3">{s.date}</td>
                <td className="p-3">{s.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
