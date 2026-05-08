const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Trang Login
exports.showLogin = (req, res) => {
    res.render("index", { page: "login", items: [], username: null });
};

// Trang Register
exports.showRegister = (req, res) => {
    res.render("index", { page: "register", items: [], username: null });
};

// Xử lý Đăng ký
exports.register = async (req, res) => {
    try {
        const { username, email, password, confirmPassword } = req.body;

        // Kiểm tra khớp mật khẩu
        if (password !== confirmPassword) {
            return res.send("Mật khẩu nhập lại không khớp!");
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Lưu cả email vào database
        await User.create({ 
            username, 
            email, 
            password: hashedPassword 
        });

        res.redirect("/auth/login");
    } catch (error) {
        res.status(500).send("Lỗi đăng ký: " + error.message);
    }
};

// Xử lý Đăng nhập
exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.send("Sai tài khoản hoặc mật khẩu");
        }

        const token = jwt.sign(
            { id: user._id, username: user.username },
            process.env.JWT_SECRET || 'secret',
            { expiresIn: '1h' }
        );

        // CẬP NHẬT DÒNG NÀY: Ép trình duyệt lưu Cookie
        res.cookie("token", token, { 
            httpOnly: true, 
            maxAge: 3600000 // 1 giờ
        });

        res.redirect("/clothes");
    } catch (error) {
        res.status(500).send("Lỗi đăng nhập: " + error.message);
    }
};

// Xử lý Đăng xuất
exports.logout = (req, res) => {
    // Xóa cookie token
    res.clearCookie("token");
    // Chuyển hướng về trang login
    res.redirect("/auth/login");
};