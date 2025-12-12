import React from "react";

export default function EditProfile() {
  return (
    <div className="font-['Segoe_UI'] bg-white text-[#333]">

      {/* HEADER */}
      <header className="bg-white p-4 px-10 border-b-2 border-[#c9c8cb]">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <div className="p-2 rounded-md">
            <img src="/asset/image/logomankai.png" className="h-9" />
          </div>

          {/* Nav */}
          <nav className="flex gap-6 mr-[600px]">
            <a className="flex items-center gap-1 text-[15px] font-medium" href="#">
              <img src="/asset/image/image/home.png" className="w-5" /> Trang chủ
            </a>
            <a className="flex items-center gap-1 text-[15px] font-medium" href="#">
              <img src="/asset/image/book.png" className="w-5" /> Bài viết
            </a>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <img src="/asset/image/search-normal.png" className="w-7 cursor-pointer" />
            <img src="/asset/image/chuong.png" className="w-7 cursor-pointer" />
            <img
              src="/asset/image/avatar.jfif"
              className="w-8 h-8 rounded-full"
            />
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-[1200px] mx-auto px-8 py-10">

        <h2 className="text-[26px] font-bold mb-2">Chỉnh sửa thông tin</h2>
        <p className="text-[13px] text-[#555] mb-6 leading-[1.4] max-w-[460px] float-right text-right -mt-10">
          Tại đây bạn có thể xem các thông tin hiển thị của mình và chỉnh sửa ảnh đại diện.
        </p>

        <div className="clear-both"></div>

        <div className="flex justify-between mt-6">

          {/* AVATAR */}
          <div className="w-[35%] text-center">
            <div className="relative inline-block">
              <img
                src="/asset/image/avatar.jfif"
                className="w-[240px] h-[240px] rounded-full object-cover"
              />
              <label className="absolute bottom-2 right-3 bg-[#f3f3f3] p-1 rounded-full cursor-pointer">
                <img src="/asset/image/camera.png" className="w-6" />
              </label>
            </div>

            <p className="text-[12px] text-[#666] mt-3">
              Kích thước ảnh nhỏ nhất: 200 x 200px, định dạng PNG hoặc JPG
            </p>
          </div>

          {/* FORM */}
          <div className="w-[55%]">
            <h4 className="text-[16px] font-bold mb-6">Thông tin cá nhân</h4>

            <form>
              <div className="grid grid-cols-2 gap-x-4 gap-y-5">

                <FormItem label="Họ" />
                <FormItem label="Tên" />
                <FormItem label="Email" type="email" />
                <FormItem label="Ngày sinh" type="date" />
                <FormItem label="Số điện thoại" />
                <FormItem label="Mã sinh viên" />

              </div>

              {/* Change Password Button */}
              <button
                type="button"
                className="w-[200px] h-[40px] mt-5 flex items-center justify-center gap-2 
                bg-[#ffece8] text-[#e86a33] border border-[#f8c4b7] rounded-lg font-semibold"
              >
                <img src="/asset/image/lock.png" className="w-5" />
                Đổi mật khẩu
              </button>
            </form>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-gradient-to-b from-[#e5663c] to-[#d95338] text-white px-10 py-10 mt-10">

        <div className="text-center mb-5 flex flex-col items-center">
          <img src="/asset/image/Frame 54.png" className="mb-2" />
          <p>MANKAI ACADEMY - HỌC VIỆN ĐÀO TẠO PHÁT TRIỂN TIẾNG NHẬT THỰC CHIẾN</p>
        </div>

        <div className="flex flex-wrap justify-between gap-10 text-left mt-6">

          {/* Column 1 */}
          <div className="min-w-[260px] leading-[1.7]">
            <h4 className="font-semibold flex items-center gap-2 mb-3">
              <img src="/asset/image/địa chỉ.png" className="w-5" /> Địa chỉ:
            </h4>
            <p>Tòa Sông Đà, Đường Phạm Hùng, Mỹ Đình, Nam Từ Liêm, Hà Nội</p>
            <p className="flex items-center gap-2 mt-1">
              <img src="/asset/image/hotline.png" className="w-5" /> 0835 662 538
            </p>
            <p className="flex items-center gap-2 mt-1">
              <img src="/asset/image/email.png" className="w-5" /> support@mankai.edu.vn
            </p>
          </div>

          {/* Column 2 */}
          <div className="min-w-[260px] leading-[1.7]">
            <h4 className="font-semibold mb-3">Theo dõi:</h4>
            <p className="flex items-center gap-2">
              <img src="/asset/image/facebook.png" className="w-5" /> Facebook
              |
              <img src="/asset/image/youtube.png" className="w-5" /> YouTube
            </p>
          </div>

          {/* Column 3 */}
          <div className="min-w-[260px] italic leading-[1.7]">
            <p>
              "Hạnh phúc là điểm khởi đầu của giáo dục và cũng là đích đến cuối cùng..."
            </p>
            <p className="font-semibold mt-2">
              Nguyễn Việt Lâm - CEO Rikkei Academy
            </p>
          </div>

        </div>

        <p className="text-[13px] text-center mt-10 opacity-80">
          © 2024 by Rikkei Academy - Rikkei Education - All rights reserved.
        </p>
      </footer>

    </div>
  );
}

function FormItem({ label, type = "text" }: any) {
  return (
    <div className="flex flex-col">
      <label className="text-[14px] font-semibold mb-1">{label}</label>
      <input
        type={type}
        className="w-full p-2 bg-[#f5f5f5] border border-[#ddd] rounded-md text-[14px]"
      />
    </div>
  );
}
