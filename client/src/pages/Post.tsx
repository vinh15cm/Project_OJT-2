import React from "react";

const Post: React.FC = () => {
  return (
    <div className="font-sans text-[#333] bg-white">

      {/* HEADER */}
      <header className="flex justify-between items-center px-8 py-4 border-b border-gray-200">
        
        {/* Logo */}
        <div className="ml-[50px] pr-[40px] border-r-2 border-gray-300">
          <img
            src="/asset/image/logo.png"
            className="h-[50px] object-contain"
            alt="logo"
          />
        </div>

        {/* NAV */}
        <nav className="flex items-center gap-6 ml-20">
          <a href="/dashboard" className="text-[#555] hover:text-[#e94e1b]">
            Trang chủ
          </a>

          <a
            href="/writer"
            className="text-[#e94e1b] font-bold"
          >
            Bài viết
          </a>
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-4">
          <img
            src="/asset/image/search-normal.png"
            className="w-5 h-5 cursor-pointer"
          />
          <img
            src="/asset/image/notification.png"
            className="w-5 h-5 cursor-pointer"
          />
          <img
            src="https://i.pravatar.cc/32"
            className="w-8 h-8 rounded-full"
          />
        </div>
      </header>

      {/* MAIN */}
      <main className="flex flex-wrap gap-10 p-8 max-w-[1200px] mx-auto">

        {/* LEFT CONTENT */}
        <section className="flex-1 min-w-[60%]">

          {/* breadcrumb */}
          <nav className="text-sm text-gray-500 mb-5">
            Trang chủ / Bài viết / <strong className="text-[#333]">Chi tiết bài viết</strong>
          </nav>

          <h1 className="text-[28px] font-bold mb-3">
            Authentication & Authorization trong ReactJS
          </h1>

          {/* meta */}
          <div className="flex items-center gap-4 text-[13px] text-gray-600 mb-6">

            <span className="bg-[#ffe2e0] text-[#e94e1b] text-xs px-3 py-1 rounded-full">
              Front-End
            </span>

            <div className="flex items-center gap-1 border-x border-gray-300 px-5">
              <img src="/asset/image/clock.png" />
              8 tháng trước
            </div>

            <img src="/asset/image/book.png" />
            <span>10–15 phút đọc</span>
          </div>

          {/* content */}
          <h2 className="text-lg font-semibold mb-3">
            Ornare eu elementum felis porttitor nunc
          </h2>

          <p className="leading-6 mb-6">
            Ornare eu elementum felis porttitor nunc tortor. Ornare neque accumsan metus nulla ultricies maecenas...
          </p>

          <img src="/asset/image/Image.png" className="w-full rounded-lg mb-6" />

          <p className="text-[#696767] font-medium">
            Lorem ipsum dolor sit amet consectetur:
          </p>

          <p className="text-[#9c9c9c] leading-6 mb-3">
            Ornare eu elementum felis porttitor nunc tortor. Ornare neque accumsan metus nulla ultricies.
          </p>

          {/* list */}
          <ul className="text-[#9c9c9c] list-disc pl-5 leading-7 mb-6">
            <li>Tellus molestie leo gravida feugiat...</li>
            <li>Sit parturient viverra ut cursus...</li>
            <li>A nullam diam rhoncus pellentesque...</li>
          </ul>

          <img src="/asset/image/Image.png" className="mb-6" />

          <b className="block mb-2">Vestibulum varius adipiscing</b>

          <p className="text-[#9c9c9c] mb-3 leading-6">
            Ornare eu elementum felis porttitor nunc tortor...
          </p>

          <ul className="text-[#9c9c9c] list-disc pl-5 leading-7 mb-6">
            <li>Tellus molestie leo gravida feugiat...</li>
            <li>Sit parturient viverra ut cursus...</li>
            <li>A nullam diam rhoncus pellentesque...</li>
          </ul>

          <img src="/asset/image/writer3.png" className="mb-4" />

          <p className="text-[#696767] font-medium">
            Lorem ipsum dolor sit amet consectetur:
          </p>

          <p className="text-[#9c9c9c] leading-6">
            Ornare eu elementum felis porttitor nunc tortor...
          </p>

        </section>

        {/* SIDEBAR */}
        <aside className="w-[30%] flex flex-col gap-6">

          <h3 className="text-lg font-bold mb-3">Bài viết cùng chủ đề</h3>

          {/* ITEM */}
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-lg shadow-md bg-white overflow-hidden">
              <div className="p-4">
                <span className="bg-[#ffe2e0] text-[#e94e1b] text-xs px-3 py-1 rounded-full">
                  Front-End
                </span>

                <img src="/asset/image/writer.png" className="w-full rounded mt-3" />

                <h4 className="font-semibold mt-2">Authentication & Authorization trong ReactJS</h4>

                <p className="text-sm text-gray-600 mt-1">
                  Chào bạn! Nếu bạn đã là học viên khóa Pro của Rikkei Academy...
                </p>

                <div className="flex items-center gap-2 text-xs text-gray-500 mt-3">
                  <img src="/asset/image/clock.png" />
                  <span className="pr-4 border-r border-gray-300">8 tháng trước</span>
                  <img src="/asset/image/book.png" />
                  <span>10–15 phút đọc</span>
                </div>
              </div>
            </div>
          ))}
        </aside>

      </main>

      {/* FOOTER */}
      <footer className="bg-gradient-to-r from-[#ff6e40] to-[#ff3d00] text-white py-10 mt-10">

        <div className="text-center mb-8">
          <img
            src="/asset/image/1745305620152.png"
            className="mx-auto mb-2 w-[150px]"
          />
          <p className="font-bold text-lg">
            MANKAI ACADEMY - HỌC VIỆN ĐÀO TẠO PHÁT TRIỂN TIẾNG NHẬT THỰC CHIẾN
          </p>
        </div>

        <hr className="border-white/40 mb-10" />

        <div className="max-w-[1200px] mx-auto grid grid-cols-3 gap-6">

          {/* contact */}
          <div>
            <h4 className="font-bold mb-4">THÔNG TIN LIÊN HỆ</h4>
            <p><i className="fas fa-map-marker-alt"></i> Tòa Song Đà, Mỹ Đình – Hà Nội</p>
            <p><i className="fas fa-phone"></i> 0835 662 538</p>
            <p><i className="fas fa-envelope"></i> support@mankai.edu.vn</p>
          </div>

          {/* social */}
          <div>
            <h4 className="font-bold mb-4">THEO DÕI CHÚNG TÔI</h4>
            <div className="flex gap-4 text-2xl">
              <i className="fab fa-facebook cursor-pointer"></i>
              <i className="fab fa-youtube cursor-pointer"></i>
              <i className="fab fa-tiktok cursor-pointer"></i>
              <i className="fab fa-instagram cursor-pointer"></i>
            </div>
          </div>

          {/* testimonial */}
          <div>
            <h4 className="font-bold mb-4">CẢM NHẬN</h4>
            <p className="italic leading-7">
              "Hạnh phúc là điểm khởi đầu của giáo dục và cũng là đích đến cuối cùng..."
            </p>
            <p className="font-bold text-right mt-3">
              Anh Nguyễn Viết Lâm - CEO Rikkei Academy
            </p>
          </div>
        </div>

        <div className="text-center mt-10 text-sm opacity-80">
          © 2024 Bản quyền thuộc về Mankai Academy - Rikkei Education
        </div>
      </footer>

    </div>
  );
};

export default Post;
