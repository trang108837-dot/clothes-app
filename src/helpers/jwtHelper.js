const jwt = require('jsonwebtoken');

exports.verifyToken = (req, res, next) => {
    // Lấy token từ cookie
    const token = req.cookies ? req.cookies.token : null; 

    // Nếu không có token, chuyển hướng về login (Bootstrap UI sẽ hiện ra)
    if (!token) {
        return res.redirect('/auth/login');
    }

    try {
        // Kiểm tra token hợp lệ
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret_key');
        req.user = decoded;
        next();
    } catch (err) {
        // Nếu token sai/hết hạn, xóa cookie và bắt login lại
        res.clearCookie('token');
        return res.redirect('/auth/login');
    }
};