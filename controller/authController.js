const User = require("../model/UsersModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.getRegisterPage = (req, res) => {
  res.render("register", { layout: false,error: null, success: null });
};

exports.register = async (req, res) => {
  try {
    const { username, password, confirmPassword, name, faculty } = req.body;

    if (!username || !password || !confirmPassword || !name) {
      return res.render("register", { layout: false,error: "กรอกข้อมูลให้ครบถ้วน", success: null });
    }

    if (password !== confirmPassword) {
      return res.render("register", { layout: false,error: "รหัสผ่านไม่ตรงกัน", success: null });
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.render("register", { layout: false,error: "ชื่อผู้ใช้นี้มีอยู่แล้ว", success: null });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      password: hashedPassword,
      name,
      faculty,
      role: "user",
      isActive: true,
    });

    await newUser.save();

    return res.render("login", { layout: false,success: "สมัครสมาชิกสำเร็จ! โปรดเข้าสู่ระบบ", error: null });
  } catch (err) {
    console.error(err);
    res.render("register", { layout: false,layout: false, error: "เกิดข้อผิดพลาดในระบบ", success: null });
  }
};

exports.getLoginPage = (req, res) => {
  res.render("login", {layout: false, layout: false,error: null });
};

exports.logout = (req, res) => {
  res.clearCookie("token");
  res.redirect("/auth/login");
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) {
      return res.render("login", { layout: false,error: "ไม่พบบัญชีผู้ใช้", success: null });
    }

    if (user.isActive === false) {
      return res.render("login", {layout: false, error: "บัญชีของคุณถูกระงับการใช้งาน", success: null });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.render("login", {layout: false, error: "รหัสผ่านไม่ถูกต้อง", success: null });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        username: user.username,
        name: user.name,
        faculty: user.faculty
      },
      process.env.JWT_SECRET || 'secretkey',
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/"
    });

    if (user.role === "admin") {
      return res.redirect("/admin/dashboard");
    } else {
      return res.redirect("/user/dashboard");
    }
  } catch (err) {
    console.error(err);
    res.render("login", {layout: false, error: "เกิดข้อผิดพลาดในระบบ", success: null });
  }
};