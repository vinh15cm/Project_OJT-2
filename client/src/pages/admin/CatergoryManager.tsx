import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function CategoryPage() {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
    if (currentUser?.email) {
      const namePart = currentUser.email.split("@")[0];
      setUserName(namePart);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      {/* HEADER */}
      <header className="flex items-center justify-between px-10 py-4 border-b bg-white shadow-sm">
        <div className="pr-10 border-r">
          <img src="/asset/image/Copy of LogoMankai 2.png" alt="Logo" className="h-10" />
        </div>

        <nav className="flex gap-6 text-gray-600 font-medium">
          <Link to="/" className="text-orange-600 font-bold text-lg">Trang chủ</Link>
          <Link to="/writter">Bài viết</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link to="/search">
            <img src="/asset/image/search-normal.png" className="w-8 cursor-pointer" />
          </Link>
          <img src="/asset/image/notification.png" className="w-8 cursor-pointer" />

          <img
            id="navbarAvatar"
            src="https://i.pravatar.cc/32"
            className="w-9 h-9 rounded-full cursor-pointer"
          />
        </div>
      </header>

      {/* WELCOME */}
      <div className="bg-[#FFF7F4] w-[900px] h-[150px] mx-auto mt-10 rounded-lg relative p-10 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">{userName}</h2>
          <p className="text-gray-700 max-w-[450px]">
            Cùng khám phá kho tàng kiến thức bất tận cùng bộ tài liệu độc quyền với Rikkei Education nhé!
          </p>
        </div>
        <img
          src="/asset/image/IMG_1351 1.png"
          className="absolute left-[730px] top-[-70px] max-h-[320px] object-contain"
        />
      </div>

      {/* TITLE */}
      <h2 className="text-center text-2xl font-bold mt-14 mb-6">Hệ thống học tập</h2>

      {/* LEARNING SYSTEM */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-10 max-w-[1000px] mx-auto pb-20">
        <Link
          to="/category_manager"
          className="bg-[#FAFAFA] p-6 rounded-xl shadow hover:shadow-md transition flex gap-4 cursor-pointer"
        >
          <img src="/asset/image/message-programming.png" className="w-12 h-12" />
          <div>
            <h3 className="font-bold text-lg">LMS</h3>
            <p className="text-sm text-gray-700 mt-1">
              Nền tảng quản lý học tập trực tuyến giúp tổ chức, theo dõi, và đánh giá các khóa học.
            </p>
          </div>
        </Link>

        <Link
          to="/base"
          className="bg-[#FAFAFA] p-6 rounded-xl shadow hover:shadow-md transition flex gap-4 cursor-pointer"
        >
          <img src="/asset/image/monitor-recorder.png" className="w-12 h-12" />
          <div>
            <h3 className="font-bold text-lg">E-Learning</h3>
            <p className="text-sm text-gray-700 mt-1">
              Phương pháp học tập trực tuyến thông qua thiết bị điện tử.
            </p>
          </div>
        </Link>

        <Link
          to="/edit_profile"
          className="bg-[#FAFAFA] p-6 rounded-xl shadow hover:shadow-md transition flex gap-4 cursor-pointer"
        >
          <img src="/asset/image/global.png" className="w-12 h-12" />
          <div>
            <h3 className="font-bold text-lg">Quản lý đào tạo</h3>
            <p className="text-sm text-gray-700 mt-1">
              Công cụ tạo và quản lý kiểm tra online cho giáo viên.
            </p>
          </div>
        </Link>

        <Link
          to="/test"
          className="bg-[#FAFAFA] p-6 rounded-xl shadow hover:shadow-md transition flex gap-4 cursor-pointer"
        >
          <img src="/asset/image/mobile-programming.png" className="w-12 h-12" />
          <div>
            <h3 className="font-bold text-lg">Bài kiểm tra</h3>
            <p className="text-sm text-gray-700 mt-1">
              Đánh giá trình độ người học trong từng lĩnh vực.
            </p>
          </div>
        </Link>
      </div>

      {/* FOOTER */}
      <footer className="bg-gradient-to-r from-orange-500 to-orange-700 text-white px-6 py-10">
        <div className="text-center">
          <img src="/asset/image/Frame 54.png" className="mx-auto mb-3 w-40" />
          <p className="font-bold text-lg">
            MANKAI ACADEMY - HỌC VIỆN PHÁT TRIỂN TIẾNG NHẬT THỰC CHIẾN
          </p>
        </div>

        <hr className="my-6 opacity-40" />

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h4 className="text-lg font-semibold mb-3 border-b pb-2">THÔNG TIN LIÊN HỆ</h4>
            <p>Tòa Sông Đà, Mỹ Đình, Hà Nội</p>
            <p>0835 662 538</p>
            <p>support@mankai.edu.vn</p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-3 border-b pb-2">THEO DÕI CHÚNG TÔI</h4>
            <div className="flex gap-4 text-2xl">
              <a><img src="/asset/image/facebook.png" className="w-7" /></a>
              <a><img src="/asset/image/youtube.png" className="w-7" /></a>
            </div>
          </div>

          <div className="italic">
            <h4 className="text-lg font-semibold mb-3 border-b pb-2">CẢM NHẬN</h4>
            <p>
              "Hạnh phúc là điểm khởi đầu của giáo dục và đích đến cuối cùng. Chúng tôi mong muốn giúp các bạn vượt qua khó khăn và chinh phục JLPT."
            </p>
            <p className="text-right font-bold mt-3">Nguyễn Viết Lâm - CEO</p>
          </div>
        </div>

        <p className="text-center text-sm mt-10 opacity-80">
          © 2024 Bản quyền thuộc về Mankai Academy - Rikkei Education
        </p>
      </footer>
    </div>
  );
}
