import { useState } from "react";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const register = (e: React.FormEvent) => {
    e.preventDefault();

    setEmailError("");
    setPasswordError("");
    setConfirmPasswordError("");

    if (!email) {
      setEmailError("Email không được để trống");
      return;
    }

    if (!email.includes("@") || (!email.endsWith(".com") && !email.endsWith(".vn"))) {
      setEmailError("Email không hợp lệ");
      return;
    }

    if (!password) {
      setPasswordError("Mật khẩu không được để trống");
      return;
    }

    if (password.length < 8) {
      setPasswordError("Mật khẩu phải có ít nhất 8 ký tự");
      return;
    }

    if (password !== confirmPassword) {
      setConfirmPasswordError("Mật khẩu xác nhận không khớp");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.some((user: any) => user.email === email)) {
      setEmailError("Email đã tồn tại");
      return;
    }

    const newUser = {
      id: users.length > 0 ? Math.max(...users.map((u: any) => u.id)) + 1 : 1,
      email,
      pass: password,
      role: email === "TamakiAko2006@gmail.com" ? "admin" : "user",
      profile: {
        lastName: "",
        firstName: "",
        birthDate: "",
        phone: "",
        studentId: "",
        avatar: "",
      },
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    const userData = {
      userId: newUser.id,
      lastName: "",
      firstName: "",
      email,
      birthDate: "",
      phone: "",
      studentId: "",
      avatar: "",
    };
    localStorage.setItem(`userData_${newUser.id}`, JSON.stringify(userData));

    const students = JSON.parse(localStorage.getItem("students") || "[]");

    const newStudent = {
      name: "",
      email: newUser.email,
      studentId: "Chưa có mã",
      phone: "Chưa có số điện thoại",
      status: "Đang hoạt động",
    };

    students.push(newStudent);
    localStorage.setItem("students", JSON.stringify(students));

    alert("Đăng ký thành công!");
    window.location.href = "login.html";
  };

  return (
    <div className="flex h-screen bg-gray-100 items-center justify-between">
      <div className="flex flex-col w-[500px] shadow-xl rounded-xl bg-white p-10 ml-[10%]">
        <div className="flex items-center gap-2 mb-5">
          <img src="../asset/image/logomankai.png" alt="Mankai Logo" className="w-10" />
          <span className="font-bold text-orange-700">Mankai Academy</span>
        </div>

        <h1 className="text-2xl font-semibold text-gray-800">Đăng ký</h1>
        <p className="text-gray-600 mt-2">Tham gia Mankai Academy ngay hôm nay!</p>

        <form onSubmit={register} className="flex flex-col gap-4 mt-5">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 border border-gray-300 rounded focus:border-orange-700 outline-none"
          />
          {emailError && <div className="text-red-500 text-sm">{emailError}</div>}

          <input
            type="password"
            placeholder="Mật khẩu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 border border-gray-300 rounded focus:border-orange-700 outline-none"
          />
          {passwordError && <div className="text-red-500 text-sm">{passwordError}</div>}

          <input
            type="password"
            placeholder="Xác nhận mật khẩu"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="p-3 border border-gray-300 rounded focus:border-orange-700 outline-none"
          />
          {confirmPasswordError && (
            <div className="text-red-500 text-sm">{confirmPasswordError}</div>
          )}

          <button className="p-3 bg-orange-700 text-white font-bold rounded hover:bg-orange-800 cursor-pointer">
            Đăng ký
          </button>

          <p className="text-sm text-center mt-2">
            Đã có tài khoản?
            <a href="../html/login.html" className="text-orange-700"> Đăng nhập</a>
          </p>
        </form>
      </div>

      <img src="../asset/image/avatar.jfif" className="w-1/2" />
    </div>
  );
}
