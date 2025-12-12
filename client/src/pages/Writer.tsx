import React from "react";
import { Link } from "react-router-dom";

export default function Writer() {
  const posts = [
    {
      img: "/images/writer.png",
      tag: "Front-end",
      title: "Authentication & Authorization trong ReactJS",
      desc: "Chào bạn! Nếu bạn đã là học viên khóa Pro của Rikkei Academy...",
      time: "8 tháng trước",
      read: "10-15 phút đọc",
      link: "/post/1",
    },
    {
      img: "/images/ww1.jpg",
      tag: "Front-end",
      title: "Evaluation Basis: [Resonance Assessment 1631-G]",
      desc: "Encore bears a Tacet Mark on her upper back...",
      time: "8 tháng trước",
      read: "10-15 phút đọc",
      link: "/post/2",
    },
    {
      img: "/images/ww2.jpg",
      tag: "Front-end",
      title: "Encore Build and Guide WW Tutorials",
      desc: "Encore bears a Tacet Mark on her upper back...",
      time: "8 tháng trước",
      read: "10-15 phút đọc",
      link: "/post/3",
    },
    // Add thêm nếu bạn muốn
  ];

  return (
    <div className="bg-gray-50 min-h-screen text-gray-800">
      {/* HEADER */}
      <header className="flex justify-between items-center px-10 py-4 border-b bg-white">
        <div className="flex items-center">
          <img src="/images/logo.png" className="h-10 border-r pr-6" />
        </div>

        <nav className="flex gap-6 text-gray-600">
          <Link to="/dashboard" className="hover:text-orange-600">
            Trang chủ
          </Link>
          <Link to="/writer" className="text-orange-600 font-semibold">
            Bài viết
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/search">
            <img src="/icons/search.png" className="w-5 cursor-pointer" />
          </Link>
          <img src="/icons/noti.png" className="w-5" />
          <img src="https://i.pravatar.cc/32" className="w-8 h-8 rounded-full" />
        </div>
      </header>

      {/* BANNER */}
      <section className="bg-orange-500 text-white py-16">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-orange-200">Trang chủ / Bài viết</p>
          <h1 className="text-5xl font-bold mt-3">Bài viết</h1>
        </div>
      </section>

      {/* FILTER */}
      <section className="max-w-6xl mx-auto py-8 px-4">
        <div className="flex items-center justify-between">
          <div className="text-xl font-semibold">Tất cả bài viết</div>

          <div className="flex items-center gap-3 text-gray-600">
            <span className="text-sm">Sắp xếp:</span>
            <select className="bg-gray-50 border rounded px-2 py-1 text-orange-600">
              <option>Front-end</option>
              <option>Lập trình C</option>
              <option>Scratch</option>
              <option>Tiếng Nhật</option>
            </select>
          </div>
        </div>

        <hr className="my-6" />

        {/* GRID POSTS */}
        <div className="grid grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <Link
              key={i}
              to={post.link}
              className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition cursor-pointer"
            >
              <img
                src={post.img}
                alt=""
                className="w-full h-48 object-cover rounded-md mb-3"
              />

              <button className="px-3 py-1 text-sm font-semibold bg-orange-100 text-orange-500 rounded">
                {post.tag}
              </button>

              <h3 className="text-lg font-bold mt-3">{post.title}</h3>

              <p className="text-sm text-gray-600 mt-2">{post.desc}</p>

              <p className="text-sm text-gray-500 mt-4 flex items-center gap-2">
                <i className="fa-solid fa-clock text-gray-500"></i> {post.time}
                <span className="text-gray-300">|</span>
                <i className="fa-solid fa-book-open text-gray-500"></i> {post.read}
              </p>
            </Link>
          ))}
        </div>

        {/* PAGINATION */}
        <div className="flex justify-center items-center gap-3 mt-10 text-gray-500">
          <span className="cursor-pointer hover:text-black">← Previous</span>
          <span className="w-8 h-8 flex items-center justify-center rounded-full bg-orange-100 text-orange-500 font-semibold">
            1
          </span>
          <span className="w-8 h-8 flex items-center justify-center">2</span>
          <span className="">3</span>
          <span className="text-gray-400">...</span>
          <span className="cursor-pointer hover:text-black">Next →</span>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gradient-to-r from-orange-500 to-orange-700 text-white mt-10 py-10">
        <div className="text-center mb-6">
          <img src="/images/frame54.png" className="mx-auto w-40 mb-4" />
          <p className="text-lg font-semibold">
            MANKAI ACADEMY - HỌC VIỆN ĐÀO TẠO PHÁT TRIỂN TIẾNG NHẬT THỰC CHIẾN
          </p>
        </div>

        <hr className="opacity-40 mb-6" />

        <div className="max-w-6xl mx-auto grid grid-cols-3 gap-8 text-sm px-4">
          <div>
            <h4 className="text-lg font-bold mb-3">THÔNG TIN LIÊN HỆ</h4>
            <p><i className="fa-solid fa-map-marker-alt mr-2"></i> Dương Phạm Hưng - Hà Nội</p>
            <p><i className="fa-solid fa-phone mr-2"></i> 0835 662 538</p>
            <p><i className="fa-solid fa-envelope mr-2"></i> support@mankai.edu.vn</p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-3">THEO DÕI CHÚNG TÔI</h4>
            <div className="flex gap-4 text-xl">
              <i className="fab fa-facebook cursor-pointer hover:-translate-y-1 transition"></i>
              <i className="fab fa-youtube cursor-pointer hover:-translate-y-1 transition"></i>
              <i className="fab fa-tiktok cursor-pointer hover:-translate-y-1 transition"></i>
              <i className="fab fa-instagram cursor-pointer hover:-translate-y-1 transition"></i>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-3">CẢM NHẬN</h4>
            <p className="italic">
              “Hạnh phúc là điểm khởi đầu của giáo dục và cũng là đích đến cuối cùng…”
            </p>
            <p className="mt-3 font-bold text-right">
              Anh Nguyễn Viết Lâm - CEO Rikkei Academy
            </p>
          </div>
        </div>

        <p className="text-center text-sm mt-10 opacity-90">
          © 2024 Mankai Academy - Rikkei Education
        </p>
      </footer>
    </div>
  );
}
