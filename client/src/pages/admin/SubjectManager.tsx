import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StudentManager() {
  return (
    import { useState, useEffect, useMemo } from "react";

type Student = {
  id: number;
  name: string;
  email: string;
  studentId?: string;
  phone?: string;
  status: "active" | "inactive";
  avatar?: string;
};

export default function StudentManager() {
  const navigate = useNavigate?.() || ((path: string) => (window.location.href = path));

  // state
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const [page, setPage] = useState(1);
  const itemsPerPage = 8;

  // modals
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Student | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [toDeleteId, setToDeleteId] = useState<number | null>(null);

  // avatar / logout
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // toast
  const [toast, setToast] = useState<{ msg: string; visible: boolean }>({ msg: "", visible: false });

  // form fields
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formStudentId, setFormStudentId] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formStatus, setFormStatus] = useState<"active" | "inactive">("active");
  const [formAvatar, setFormAvatar] = useState<string | undefined>(undefined);

  // protect route - only admin
  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
      navigate("/login");
      return;
    }
    try {
      const u = JSON.parse(currentUser);
      if (u.role !== "admin") navigate("/");
    } catch (e) {
      navigate("/login");
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // load students from localStorage
  useEffect(() => {
    const raw = localStorage.getItem("studentList");
    if (raw) {
      try {
        setStudents(JSON.parse(raw));
      } catch (e) {
        setStudents([]);
      }
    } else {
      // sample data
      const demo: Student[] = [
        { id: 1, name: "Nguyễn Văn A", email: "a@example.com", studentId: "S001", phone: "0912345678", status: "active" },
        { id: 2, name: "Trần Thị B", email: "b@example.com", studentId: "S002", phone: "0987654321", status: "inactive" },
      ];
      setStudents(demo);
      localStorage.setItem("studentList", JSON.stringify(demo));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("studentList", JSON.stringify(students));
  }, [students]);

  // derived data
  const filtered = useMemo(() => {
    let list = [...students];
    if (filter !== "all") list = list.filter((s) => s.status === filter);
    if (search.trim()) list = list.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));
    list.sort((a, b) => (sortOrder === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));
    return list;
  }, [students, search, filter, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const currentItems = filtered.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  // helpers
  const resetForm = () => {
    setFormName("");
    setFormEmail("");
    setFormStudentId("");
    setFormPhone("");
    setFormStatus("active");
    setFormAvatar(undefined);
    setEditing(null);
  };

  const openCreate = () => {
    resetForm();
    setShowForm(true);
  };

  const openEdit = (s: Student) => {
    setEditing(s);
    setFormName(s.name);
    setFormEmail(s.email);
    setFormStudentId(s.studentId || "");
    setFormPhone(s.phone || "");
    setFormStatus(s.status);
    setFormAvatar(s.avatar);
    setShowForm(true);
  };

  const saveStudent = () => {
    if (!formName.trim() || !formEmail.trim()) {
      showToast("Vui lòng nhập tên và email");
      return;
    }

    if (editing) {
      setStudents((prev) => prev.map((p) => (p.id === editing.id ? { ...p, name: formName, email: formEmail, studentId: formStudentId, phone: formPhone, status: formStatus, avatar: formAvatar } : p)));
      showToast("Cập nhật học viên thành công");
    } else {
      const id = students.length ? Math.max(...students.map((s) => s.id)) + 1 : 1;
      const newS: Student = { id, name: formName, email: formEmail, studentId: formStudentId, phone: formPhone, status: formStatus, avatar: formAvatar };
      setStudents((prev) => [newS, ...prev]);
      showToast("Thêm học viên thành công");
    }
    setShowForm(false);
    resetForm();
  };

  const confirmDelete = (id: number) => {
    setToDeleteId(id);
    setShowConfirm(true);
  };

  const doDelete = () => {
    if (toDeleteId !== null) {
      setStudents((prev) => prev.filter((s) => s.id !== toDeleteId));
      setShowConfirm(false);
      setToDeleteId(null);
      showToast("Xóa học viên thành công");
    }
  };

  const showToast = (msg: string) => {
    setToast({ msg, visible: true });
    setTimeout(() => setToast((t) => ({ ...t, visible: false })), 3000);
  };

  const handleAvatarUpload = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setFormAvatar(String(reader.result));
    reader.readAsDataURL(file);
  };

  const logout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r p-6">
        <div className="flex items-center gap-3 mb-4">
          <img src="/asset/image/logomankai.png" className="h-9" alt="logo" />
          <div className="font-bold text-lg">Study Tracker</div>
        </div>
        <p className="text-sm text-gray-500 mb-6">Quản lý tiến độ học tập</p>
        <ul className="space-y-2">
          <li>
            <a className="flex items-center gap-3 p-2 rounded hover:bg-gray-50" href="/category">
              <img src="/asset/icons/Notebook.png" className="w-5" /> Quản lý môn học
            </a>
          </li>
          <li>
            <a className="flex items-center gap-3 p-2 rounded bg-blue-50 text-orange-600 font-medium" href="/subject">
              <img src="/asset/icons/baihoc.png" className="w-5" /> Quản lý bài học
            </a>
          </li>
          <li>
            <a className="flex items-center gap-3 p-2 rounded hover:bg-gray-50" href="/student">
              <img src="/asset/icons/Notebook.png" className="w-5" /> Quản lý sinh viên
            </a>
          </li>
        </ul>
      </aside>

      {/* MAIN */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <img src="/asset/icons/View grid.png" className="w-8" />
            <h1 className="text-2xl font-semibold">Quản lý sinh viên</h1>
          </div>

          <div className="flex items-center gap-3">
            <input
              className="border rounded px-3 py-2 w-64"
              placeholder="Tìm kiếm theo tên..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
            <select className="border rounded px-3 py-2" value={filter} onChange={(e) => setFilter(e.target.value as any)}>
              <option value="all">Tất cả</option>
              <option value="active">Đang hoạt động</option>
              <option value="inactive">Ngừng hoạt động</option>
            </select>
            <button className="bg-orange-600 text-white px-4 py-2 rounded" onClick={openCreate}>
              Thêm mới
            </button>
            <button className="px-3 py-2 border rounded" onClick={() => setShowLogoutConfirm(true)}>Đăng xuất</button>
          </div>
        </div>

        {/* TABLE */}
        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3">#</th>
                <th className="p-3 cursor-pointer" onClick={() => setSortOrder((o) => (o === "asc" ? "desc" : "asc"))}>Họ và tên</th>
                <th className="p-3">Email</th>
                <th className="p-3">Mã HS</th>
                <th className="p-3">SĐT</th>
                <th className="p-3">Trạng thái</th>
                <th className="p-3">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((s) => (
                <tr key={s.id} className="border-t hover:bg-gray-50">
                  <td className="p-3 align-top">{s.id}</td>
                  <td className="p-3 flex items-center gap-3">
                    <img src={s.avatar || "/asset/image/avatar.jfif"} className="w-10 h-10 rounded-full object-cover" alt="av" />
                    <div>
                      <div className="font-medium">{s.name}</div>
                    </div>
                  </td>
                  <td className="p-3">{s.email}</td>
                  <td className="p-3">{s.studentId}</td>
                  <td className="p-3">{s.phone}</td>
                  <td className="p-3">{s.status === "active" ? <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">Đang hoạt động</span> : <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-sm">Ngừng hoạt động</span>}</td>
                  <td className="p-3">
                    <button className="action-btn edit mr-2" onClick={() => openEdit(s)} aria-label="edit">✏️</button>
                    <button className="action-btn delete" onClick={() => confirmDelete(s.id)} aria-label="delete">🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-6 gap-2">
          <button className="px-3 py-1 rounded border" disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Prev</button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button key={i} className={`px-3 py-1 rounded ${page === i + 1 ? "bg-orange-600 text-white" : "border"}`} onClick={() => setPage(i + 1)}>{i + 1}</button>
          ))}
          <button className="px-3 py-1 rounded border" disabled={page === totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>Next</button>
        </div>
      </main>

      {/* FORM MODAL */}
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">{editing ? "Cập nhật học viên" : "Thêm học viên"}</h3>
            <div className="space-y-3">
              <input className="w-full border rounded px-3 py-2" placeholder="Họ và tên" value={formName} onChange={(e) => setFormName(e.target.value)} />
              <input className="w-full border rounded px-3 py-2" placeholder="Email" value={formEmail} onChange={(e) => setFormEmail(e.target.value)} />
              <input className="w-full border rounded px-3 py-2" placeholder="Mã học sinh" value={formStudentId} onChange={(e) => setFormStudentId(e.target.value)} />
              <input className="w-full border rounded px-3 py-2" placeholder="Số điện thoại" value={formPhone} onChange={(e) => setFormPhone(e.target.value)} />

              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2">Trạng thái:
                  <select value={formStatus} onChange={(e) => setFormStatus(e.target.value as any)} className="border rounded px-2 py-1">
                    <option value="active">Đang hoạt động</option>
                    <option value="inactive">Ngừng hoạt động</option>
                  </select>
                </label>
              </div>

              <div>
                <label className="block text-sm mb-2">Avatar</label>
                <input type="file" accept="image/*" onChange={(e) => { if (e.target.files && e.target.files[0]) handleAvatarUpload(e.target.files[0]); }} />
                {formAvatar && <img src={formAvatar} alt="preview" className="w-20 h-20 rounded mt-2 object-cover" />}
              </div>

              <div className="flex gap-2 mt-4">
                <button className="bg-orange-600 text-white px-4 py-2 rounded" onClick={saveStudent}>{editing ? "Lưu" : "Thêm"}</button>
                <button className="px-4 py-2 border rounded" onClick={() => { setShowForm(false); resetForm(); }}>Hủy</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONFIRM DELETE */}
      {showConfirm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm text-center">
            <p className="mb-4">Bạn có chắc muốn xóa học viên này?</p>
            <div className="flex gap-3 justify-center">
              <button className="px-4 py-2 bg-red-600 text-white rounded" onClick={doDelete}>Xóa</button>
              <button className="px-4 py-2 border rounded" onClick={() => setShowConfirm(false)}>Hủy</button>
            </div>
          </div>
        </div>
      )}

      {/* LOGOUT CONFIRM */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm text-center">
            <p className="mb-4">Bạn có chắc muốn đăng xuất không?</p>
            <div className="flex gap-3 justify-center">
              <button className="px-4 py-2 bg-red-600 text-white rounded" onClick={logout}>Đăng xuất</button>
              <button className="px-4 py-2 border rounded" onClick={() => setShowLogoutConfirm(false)}>Hủy</button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}
      <div className={`fixed top-6 right-6 p-4 rounded shadow text-white ${toast.visible ? "bg-blue-700" : "hidden"}`}>
        {toast.msg}
      </div>
    </div>
  );
}
  );
}
