import { Link } from "react-router-dom";

export default function StudentDashboard() {
  return (
    <div className="min-h-screen bg-white text-black">

      {/* HEADER */}
      <header className="flex justify-between px-8 py-4 border-b">
        <div className="flex items-center gap-6">
          <img src="/logo.png" className="h-10" />
          <nav className="flex gap-6">
            <Link to="/" className="text-orange-600 font-bold text-lg">Trang chủ</Link>
            <Link to="/posts">Bài viết</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <img src="/search.png" className="w-6 cursor-pointer" />
          <img src="/notification.png" className="w-6 cursor-pointer" />
          <img src="https://i.pravatar.cc/32" className="rounded-full w-8 h-8" />
        </div>
      </header>

      {/* WELCOME */}
      <div className="relative bg-[#FFF7F4] w-[900px] h-[150px] rounded-lg mx-auto mt-10 p-10 flex justify-between">
        <div>
          <h2 className="text-3xl font-bold">Xin chào, Student!</h2>
          <p className="text-gray-700 mt-3">
            Cùng khám phá kho tàng kiến thức cùng Rikkei Education!
          </p>
        </div>
        <img src="/welcome.png" className="absolute -top-16 right-0 h-72" />
      </div>

      <h2 className="text-center text-2xl font-bold mt-10 mb-6">Hệ thống học tập</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[900px] mx-auto mb-20">

        {/* E-learning */}
        <DashboardItem
          title="E-Learning"
          desc="Phương pháp học tập linh hoạt cho người học"
          img="/e-learning.png"
          to="/e-learning"
        />

        {/* Bài kiểm tra */}
        <DashboardItem
          title="Bài kiểm tra"
          desc="Đánh giá trình độ học tập"
          img="/test.png"
          to="/test"
        />

      </div>

    </div>
  );
}

function DashboardItem({ title, desc, img, to }) {
  return (
    <div
      onClick={() => (window.location.href = to)}
      className="bg-[#FAFAFA] p-6 rounded-xl shadow cursor-pointer flex gap-4 hover:shadow-lg transition"
    >
      <img src={img} className="w-12 h-12" />
      <div>
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-sm mt-2">{desc}</p>
      </div>
    </div>
  );
}
