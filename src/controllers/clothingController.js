const Clothing = require("../models/Clothing");
const jwt = require("jsonwebtoken");

exports.list = async (req, res) => {
    try {
        const { type, season } = req.query; // Lấy season từ đường dẫn URL
        let filter = {};

        if (type) filter.type = type;
        if (season) filter.season = season;

        // --- PHẦN BỔ SUNG: LOGIC PHÂN TRANG ---
        const limit = 6; 
        const pageNum = parseInt(req.query.page) || 1;
        const skip = (pageNum - 1) * limit;

        const totalItems = await Clothing.countDocuments(filter);
        const totalPages = Math.ceil(totalItems / limit);
        // -------------------------------------

        const items = await Clothing.find(filter)
            .skip(skip)
            .limit(limit);

        // --- Lấy username từ Token (Giữ nguyên logic cũ) ---
        let username = null;
        const token = req.cookies.token;
        if (token) {
            try {
                const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
                username = decoded.username;
            } catch (err) {
                username = null;
            }
        }

        // Truyền thêm currentSeason để View biết đang lọc theo mùa nào
        res.render("index", { 
            page: "list", 
            items: items, 
            username: username,
            currentPage: pageNum,
            totalPages: totalPages,
            currentSeason: season || "" 
        });
    } catch (error) {
        res.status(500).send("Lỗi: " + error.message);
    }
};

exports.showCreate = (req, res) => {
    let username = null;
    const token = req.cookies.token;
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
            username = decoded.username;
        } catch (err) { username = null; }
    }

    res.render("index", { 
        page: "create", 
        items: [], 
        username: username 
    });
};

exports.create = async (req, res) => {
    try {
        await Clothing.create(req.body);
        res.redirect("/clothes");
    } catch (error) {
        res.status(500).send("Lỗi: " + error.message);
    }
};