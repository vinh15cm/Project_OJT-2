import { useState, useEffect } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    "../asset/image/IMG1.png",
    "../asset/image/4.png",
    "../asset/image/5.png",
  ];

  const login = (e: React.FormEvent) => {
    e.preventDefault();

    setErrorMsg("");

    if (!email) return setErrorMsg("Email không được để trống");
    if (!pass) return setErrorMsg("Mật khẩu không được để trống");

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find((u: any) => u.email === email && u.pass === pass);

    if (!user) return setErrorMsg("Email hoặc mật khẩu không đúng");

    localStorage.setItem("currentUser", JSON.stringify(user));

    if (user.role === "admin") window.location.href = "/admin";
    else if (user.role === "teacher") window.location.href = "/teacher";
    else window.location.href = "/student";
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* FORM */}
      <div className="flex flex-col w-[500px] shadow-xl rounded-xl bg-white p-10 m-auto ml-[10%]">
        <div className="flex items-center gap-2 mb-5">
          <img src="../asset/image/logomankai.png" className="w-10" />
          <span className="font-bold text-orange-700">Mankai Academy</span>
        </div>

        <h1 className="text-2xl font-semibold text-gray-800">Đăng nhập</h1>
        <p className="text-gray-600 mt-2">Khám phá kho học liệu độc quyền với Mankai Academy</p>

        <form onSubmit={login} className="flex flex-col gap-4 mt-5">
          <input
            type="email"
            placeholder="Email của bạn"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 border border-gray-300 rounded focus:border-orange-700 outline-none"
          />

          <input
            type="password"
            placeholder="Mật khẩu"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            className="p-3 border border-gray-300 rounded focus:border-orange-700 outline-none"
          />

          {errorMsg && <p className="text-red-500 text-sm text-center -mt-2">{errorMsg}</p>}

          <button className="p-3 bg-orange-700 text-white font-bold rounded hover:bg-orange-800 cursor-pointer">
            Đăng nhập
          </button>

          <p className="text-sm text-center mt-2">
            Chưa có tài khoản?
            <a href="/register" className="text-orange-700"> Đăng ký</a>
          </p>
        </form>
      </div>

      {/* SLIDER */}
      <div className="relative w-1/2 h-full hidden md:block">
        {slides.map((src, index) => (
          <img
            key={index}
            src={src}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              currentSlide === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        <div className="absolute bottom-28 left-20 text-white drop-shadow-lg">
          <h3 className="text-4xl font-bold">Kho học liệu miễn phí</h3>
          <p className="mt-2 text-lg">Miễn phí truy cập hàng trăm tài liệu chất lượng cao</p>
        </div>

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-3">
          {slides.map((_, index) => (
            <span
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
                currentSlide === index ? "bg-white" : "bg-white/50"
              }`}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
}
