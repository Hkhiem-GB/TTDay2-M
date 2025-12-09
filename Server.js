// // server.js
// const express = require('express');
// const app = express();
// const port = 3000;
//
// // 1. Cấu hình để server hiểu các file trong thư mục 'public'
// app.use(express.static('public'));
//
// // 2. TẠO API DỮ LIỆU NHẠC (Giả lập database)
// const vpopSongs = [
//     { id: 1, title: "APT.", artist: "Bruno Mars và Rosé", image: "", lyrics: "..." },
//     { id: 2, title: "", artist: "", image: "", lyrics: "" },
//     { id: 3, title: "", artist: "", image: "", lyrics: "..." },
//     { id: 4, title: "", artist: "", image: "", lyrics: "..." },
//     { id: 5, title: "", artist: "", image: "", lyrics: "..." }
// ];
//
// // API Endpoint: Trả về danh sách nhạc khi Frontend gọi
// app.get('/api/songs', (req, res) => {
//     res.json(vpopSongs);
// });
//
// // Khởi động server
// app.listen(port, () => {
//     console.log(`Web nghe nhạc đang chạy tại: http://localhost:${port}`);
// });

const express = require('express');
const mongoose = require('mongoose'); // Gọi thư viện Mongoose
const app = express();
const axios = require('axios');
const port = 3000;

// Cấu hình thư mục public chứa HTML/CSS/Anh
app.use(express.static('public'));
app.use(express.json());

// --- PHẦN KẾT NỐI MONGODB ---
// 127.0.0.1:27017 là địa chỉ mặc định của MongoDB trên máy cá nhân
mongoose.connect('mongodb://127.0.0.1:27017/vpop-music')
    .then(() => console.log('✅ Đã kết nối thành công với MongoDB!'))
    .catch((err) => console.error('❌ Lỗi kết nối:', err));

// --- ĐỊNH NGHĨA DATA (Schema) ---
const songSchema = new mongoose.Schema({
    title: String,
    artist: String,
    image: String,
    lyrics: String
});
const Song = mongoose.model('Song', songSchema);

// --- CÁC API ---

// 1. API lấy danh sách bài hát (Cho Frontend dùng)
app.get('/api/songs', async (req, res) => {
    const songs = await Song.find(); // Lấy tất cả bài hát trong DB
    res.json(songs);
});

// 2. API nạp dữ liệu mẫu (Chạy 1 lần để có nhạc ban đầu)
app.get('/api/seed', async (req, res) => {
    // Xóa dữ liệu cũ nếu có để tránh trùng lặp
    await Song.deleteMany({});

    const sampleSongs = [
        {
            title: "APT.",
            artist: "Bruno Mars và Rosé",
            image: "https://kenh14cdn.com/203336854389633024/2024/10/19/image2-17292416459121790108494-1729308929316-1729308929384124787485.png",
            lyrics: "..."
        },
        {
            title: "On The Ground",
            artist: "Rosé",
            image: "https://i.ytimg.com/vi/CKZvWhCqx1s/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLClETv9R_I2hQo7qtGwxIhB-qE3pw",
            lyrics: "..."
        },
        {
            title: "Lovesick Girls",
            artist: "Black Pink",
            image: "https://upload.wikimedia.org/wikipedia/vi/4/45/Lovesick_Girls_Poster.jpeg",
            lyrics: "..."
        },
        {
            title: "Pink Venom",
            artist: "Black Pink",
            image: "https://i.redd.it/4qz1wqcjwhh91.jpg",
            lyrics: "..."
        },
        {
            title: "As If It's Your Last",
            artist: "Black Pink",
            image: "https://i1.sndcdn.com/artworks-000474350361-im82nw-t500x500.jpg",
            lyrics: "..."
        }
    ];

    await Song.insertMany(sampleSongs);
    res.send("Đã nạp nhạc vào Database thành công! Hãy quay lại trang chủ.");
});

// 3. (MỚI) API TÌM KIẾM ONLINE TỪ ITUNES
// Cách gọi: http://localhost:3000/api/search-online?keyword=Rose
app.get('/api/search-online', async (req, res) => {
    try {
        const keyword = req.query.keyword || 'Rosé';

        // Gọi sang server của Apple
        const url = `https://itunes.apple.com/search?term=${encodeURIComponent(keyword)}&limit=100&media=music`;
        console.log("Đang tìm kiếm online: " + keyword);

        const response = await axios.get(url);

        // Lọc dữ liệu trả về cho gọn
        const songs = response.data.results.map(item => ({
            title: item.trackName,
            artist: item.artistName,
            image: item.artworkUrl100,
            duration: item.trackTimeMillis,
            audio: item.previewUrl,
            lyrics: "Lời bài hát đang cập nhật..."
        }));

        res.json(songs);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Lỗi khi gọi API Apple" });
    }
});

app.listen(port, () => {
    console.log(`Server chạy tại: http://localhost:${port}`);
});