export default function TeacherDashboard() {
  return (
    <div className="min-h-screen px-10 py-10">

      <h2 className="text-3xl font-bold mb-10">Teacher Dashboard</h2>

      <div className="grid grid-cols-2 gap-6">

        {/* E-learning */}
        <DashboardItem
          title="E-Learning"
          desc="Phương pháp học tập trực tuyến"
          img="/e-learning.png"
          to="/e-learning"
        />

        {/* Quản lý đào tạo */}
        <DashboardItem
          title="Quản lý đào tạo"
          desc="Tạo & quản lý bài kiểm tra"
          img="/training.png"
          to="/training"
        />

        {/* Bài kiểm tra */}
        <DashboardItem
          title="Bài kiểm tra"
          desc="Đánh giá trình độ học viên"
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
      className="bg-gray-100 p-6 rounded-xl shadow cursor-pointer flex gap-4 hover:shadow-lg transition"
    >
      <img src={img} className="w-12 h-12" />
      <div>
        <h3 className="font-bold">{title}</h3>
        <p className="mt-2 text-sm">{desc}</p>
      </div>
    </div>
  );
}
