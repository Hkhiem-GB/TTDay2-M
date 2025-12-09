// server.js
const express = require('express');
const app = express();
const port = 3000;

// 1. Cấu hình để server hiểu các file trong thư mục 'public'
app.use(express.static('public'));

// 2. TẠO API DỮ LIỆU NHẠC (Giả lập database)
const vpopSongs = [
    { id: 1, title: "APT.", artist: "Bruno Mars và Rosé", image: "https://kenh14cdn.com/203336854389633024/2024/10/19/image2-17292416459121790108494-1729308929316-1729308929384124787485.png", lyrics: "..." },
    { id: 2, title: "On The Ground", artist: "Rosé", image: "https://i.ytimg.com/vi/CKZvWhCqx1s/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLClETv9R_I2hQo7qtGwxIhB-qE3pw", lyrics: "" },
    { id: 3, title: "Lovesick Girls", artist: "Black Pink", image: "https://upload.wikimedia.org/wikipedia/vi/4/45/Lovesick_Girls_Poster.jpeg", lyrics: "..." },
    { id: 4, title: "Pink Venom", artist: "Black Pink", image: "https://i.redd.it/4qz1wqcjwhh91.jpg", lyrics: "..." },
    { id: 5, title: "As If It's Your Last", artist: "Black Pink", image: "https://i1.sndcdn.com/artworks-000474350361-im82nw-t500x500.jpg", lyrics: "..." }
];

// API Endpoint: Trả về danh sách nhạc khi Frontend gọi
app.get('/api/songs', (req, res) => {
    res.json(vpopSongs);
});

// Khởi động server
app.listen(port, () => {
    console.log(`Web nghe nhạc đang chạy tại: http://localhost:${port}`);
});