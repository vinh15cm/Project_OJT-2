import React from "react";
import { useNavigate } from "react-router-dom";

const Error404: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#333]">

      {/* HEADER */}
      <header className="bg-white border-b-2 border-[#c9c8cb] px-10 py-4 flex items-center justify-between">
        <div className="logo">
          <img src="" className="h-10" />
        </div>

        <nav className="flex gap-6 text-[15px] font-medium">
          <a href="/dashboard" className="flex items-center gap-1">
            Trang chủ
          </a>
          <a href="/writer" className="flex items-center gap-1">
            Bài viết
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <img
            onClick={() => navigate("/search")}
            src="/asset/image/search-normal.png"
            className="w-7 h-7 cursor-pointer"
          />
          <img src="/asset/image/notification.png" className="w-7 h-7" />
          <img
            src="https://i.pravatar.cc/32"
            alt="Avatar"
            className="w-8 h-8 rounded-full"
          />
        </div>
      </header>

      {/* ERROR BODY */}
      <div className="flex flex-col items-center justify-center text-center py-20">
        <img
          src="/asset/image/Frame.png"
          alt="Error 404"
          className="w-[420px] h-[420px]"
        />
        <h3 className="text-3xl font-semibold mt-4">Oops!</h3>
        <p className="text-gray-600 mb-6 text-[17px]">
          Trang không thể tìm thấy.
        </p>

        <button
          onClick={() => navigate("/")}
          className="px-5 py-2 bg-[#ffece8] border border-[#f8c4b7] rounded-lg text-[#e86a33] font-semibold flex items-center gap-2"
        >
          Về trang chủ
          <img src="/asset/image/Icon.png" className="w-4 h-4" />
        </button>
      </div>

      {/* FOOTER */}
      <footer className="bg-gradient-to-b from-[#e5663c] to-[#d95338] text-white px-10 py-12 mt-auto">
        <div className="text-center mb-8">
          <img src="/asset/image/1745305620152.png" className="mx-auto mb-3" />
          <p className="text-sm">
            MANKAI ACADEMY - HỌC VIỆN ĐÀO TẠO PHÁT TRIỂN TIẾNG NHẬT THỰC CHIẾN
          </p>
        </div>

        <div className="max-w-5xl mx-auto flex flex-wrap justify-between gap-10">

          {/* Column 1 */}
          <div className="min-w-[240px]">
            <h4 className="font-semibold mb-3">THÔNG TIN LIÊN HỆ</h4>
            <p className="flex items-center gap-2 mb-1 text-sm">
              <i className="fa-solid fa-map-marker-alt"></i>
              Tòa Song Đà, Dương Phạm Hưng, Mỹ Đình, Hà Nội
            </p>
            <p className="flex items-center gap-2 mb-1 text-sm">
              <i className="fa-solid fa-phone"></i>
              0835 662 538
            </p>
            <p className="flex items-center gap-2 mb-1 text-sm">
              <i className="fa-solid fa-envelope"></i>
              support@mankai.edu.vn
            </p>
          </div>

          {/* Column 2 */}
          <div className="min-w-[240px]">
            <h4 className="font-semibold mb-3">THEO DÕI CHÚNG TÔI</h4>
            <div className="flex gap-4 text-xl">
              <i className="fab fa-facebook cursor-pointer"></i>
              <i className="fab fa-youtube cursor-pointer"></i>
              <i className="fab fa-tiktok cursor-pointer"></i>
              <i className="fab fa-instagram cursor-pointer"></i>
            </div>
          </div>

          {/* Column 3 */}
          <div className="min-w-[240px] max-w-[360px] italic text-sm">
            <h4 className="font-semibold mb-3 not-italic">CẢM NHẬN</h4>
            <p>
              "Hạnh phúc là điểm khởi đầu của giáo dục và cũng là đích đến cuối
              cùng..."
            </p>
            <p className="mt-2 font-semibold">
              Anh Nguyễn Viết Lâm - CEO Rikkei Academy
            </p>
          </div>
        </div>

        <div className="text-center mt-10 text-xs opacity-80">
          © 2024 Bản quyền thuộc về Mankai Academy - Rikkei Education
        </div>
      </footer>
    </div>
  );
};

export default Error404;
