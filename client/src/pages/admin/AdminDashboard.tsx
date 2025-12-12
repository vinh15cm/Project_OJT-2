export default function AdminDashboard() {
  return (
    <div className="min-h-screen px-10 py-10">

      <h2 className="text-3xl font-bold mb-10">Admin Dashboard</h2>

      <div className="grid grid-cols-2 gap-6">

        {/* LMS */}
        <DashboardItem
          title="LMS"
          desc="Quản lý học tập trực tuyến"
          img="/lms.png"
          to="/lms"
        />

        {/* E-learning */}
        <DashboardItem
          title="E-Learning"
          desc="Phương pháp học tập linh hoạt"
          img="/e-learning.png"
          to="/e-learning"
        />

        {/* Quản lý đào tạo */}
        <DashboardItem
          title="Quản lý đào tạo"
          desc="Quản lý bài kiểm tra & khóa học"
          img="/training.png"
          to="/training"
        />

        {/* Test */}
        <DashboardItem
          title="Bài kiểm tra"
          desc="Đánh giá học viên"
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
