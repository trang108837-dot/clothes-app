require('dotenv').config();
const express = require('express');
// const expressLayouts = require('express-ejs-layouts'); // Tắt để không bị lỗi lookup layout
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser'); 
const app = express();


// --- Cấu hình View Engine ---
// app.use(expressLayouts); // Tắt dòng này vì bạn dùng 1 file index.ejs duy nhất
// app.set('layout', 'layouts/main'); // Tắt dòng này để tránh lỗi "Failed to lookup view"
app.set('view engine', 'ejs');
app.set('views', './src/views');

// --- Middlewares ---
app.use(cookieParser()); 
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("./src/public"));

// --- Routes ---
const clothingRoutes = require("./src/routes/clothingRoutes");
const authRoutes = require("./src/routes/authRoutes"); 

app.use("/auth", authRoutes);
app.use("/clothes", clothingRoutes);
app.get('/', (req, res) => res.redirect('/clothes')); 

// --- Kết nối Database ---
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/clothes-app')
    .then(() => {
        console.log("✅ MongoDB connected");
        app.listen(3000, () => console.log("🚀 Server running: http://localhost:3000"));
    })
    .catch(err => console.log("❌ Lỗi kết nối:", err));