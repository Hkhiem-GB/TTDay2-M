document.addEventListener('DOMContentLoaded', () => {
    const songListBody = document.getElementById('song-list-body');
    const npImage = document.getElementById('np-image');
    const npTitle = document.getElementById('np-title');
    const npArtist = document.getElementById('np-artist');
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');
    const homeBtn = document.getElementById('home-btn');
    const audioPlayer = document.getElementById('audio-player'); // Thẻ audio
    const playPauseBtn = document.querySelector('.play-pause');  // Nút tròn to
    const playIcon = playPauseBtn.querySelector('i');            // Cái icon bên trong nút

    // --- HÀM MỚI: Đổi mili-giây sang phút:giây (Ví dụ: 200000 -> 3:20) ---
    function formatTime(ms) {
        if (!ms) return '--:--'; // Nếu không có thời gian thì hiện gạch ngang
        const minutes = Math.floor(ms / 60000);
        const seconds = ((ms % 60000) / 1000).toFixed(0);
        // Thêm số 0 đằng trước nếu giây nhỏ hơn 10 (ví dụ: 3:5 -> 3:05)
        return minutes + ":" + (seconds < 10 ? '0' : '') + seconds;
    }

    // --- HÀM 1: CHƠI NHẠC (QUAN TRỌNG NHẤT) ---
    function playSong(song) {
        // 1. Cập nhật giao diện
        npImage.src = song.image;
        npTitle.textContent = song.title;
        npArtist.textContent = song.artist;

        // 2. Nạp nguồn nhạc vào thẻ Audio
        if (song.audio) {
            audioPlayer.src = song.audio; // Gán link nhạc
            audioPlayer.play();           // Ra lệnh phát

            // Đổi icon sang nút Pause (||)
            playIcon.classList.remove('fa-play');
            playIcon.classList.add('fa-pause');
        } else {
            alert("Bài này chưa có link nhạc online!");
        }
    }

    // --- HÀM 2: XỬ LÝ NÚT PLAY/PAUSE TO BÊN PHẢI ---
    playPauseBtn.addEventListener('click', () => {
        if (audioPlayer.paused) {
            // Nếu đang dừng thì phát tiếp
            audioPlayer.play();
            playIcon.classList.remove('fa-play');
            playIcon.classList.add('fa-pause');
        } else {
            // Nếu đang hát thì tạm dừng
            audioPlayer.pause();
            playIcon.classList.remove('fa-pause');
            playIcon.classList.add('fa-play');
        }
    });



    function renderSongList(songs) {
        songListBody.innerHTML = '';

        songs.forEach((song, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="song-stt">${index + 1}</td>
                <td class="song-info">
                    <img src="${song.image}" class="song-thumb">
                    <span class="song-title">${song.title}</span>
                </td>
                <td class="song-artist">${song.artist}</td>
                <td class="song-time">${formatTime(song.duration)}</td>
            `;

            // --- ĐOẠN MỚI CẬP NHẬT Ở ĐÂY ---
            row.addEventListener('click', function() {
                // 1. Phát nhạc (Giữ nguyên)
                playSong(song);

                // 2. Xử lý giao diện (Logic Bật/Tắt đèn)

                // Tìm dòng nào đang sáng (active) thì tắt nó đi
                const currentActive = document.querySelector('.active-song');
                if (currentActive) {
                    currentActive.classList.remove('active-song');
                }

                // Bật đèn cho dòng vừa bấm (this chính là row)
                this.classList.add('active-song');
            });
            // -------------------------------

            songListBody.appendChild(row);
        });
    }

    function playSong(song) {
        npImage.src = song.image;
        npTitle.textContent = song.title;
        npArtist.textContent = song.artist;
    }

    async function fetchSongs(apiUrl) {
        try {
            songListBody.innerHTML = '<tr><td colspan="4" style="text-align:center;">Đang tải...</td></tr>';
            const response = await fetch(apiUrl);
            const songs = await response.json();
            renderSongList(songs);
        } catch (error) { console.error("Lỗi:", error); }
    }

    // Mặc định load nhạc trong kho
    fetchSongs('/api/songs');

    searchBtn.addEventListener('click', () => {
        const keyword = searchInput.value;
        if (keyword.trim() !== "") {
            fetchSongs(`/api/search-online?keyword=${keyword}`);
        } else {
            fetchSongs('/api/songs');
        }
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchBtn.click();
    });

    // --- SỰ KIỆN: Khi bấm nút Trang Chủ (Home) ---
    homeBtn.addEventListener('click', () => {
        // 1. Xóa chữ trong ô tìm kiếm (nếu có)
        searchInput.value = '';

        // 2. Load lại danh sách nhạc gốc từ Database
        fetchSongs('/api/songs');

        // (Tuỳ chọn) Đổi màu active cho menu (Nếu cậu muốn làm kỹ)
        document.querySelector('.menu li.active').classList.remove('active');
        homeBtn.classList.add('active');
    });
});