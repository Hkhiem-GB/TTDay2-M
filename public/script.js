document.addEventListener('DOMContentLoaded', () => {
    const songListBody = document.getElementById('song-list-body');

    // Các phần tử bên khung phải (Player)
    const npImage = document.getElementById('np-image');
    const npTitle = document.getElementById('np-title');
    const npArtist = document.getElementById('np-artist');
    const npLyrics = document.getElementById('np-lyrics');

    // 1. GỌI API LẤY DỮ LIỆU
    fetch('/api/songs')
        .then(response => response.json())
        .then(songs => {
            // 2. Render danh sách bài hát ra bảng
            songs.forEach((song, index) => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${index + 1}</td>
                    <td style="color: white; font-weight: 500;">${song.title}</td>
                    <td>${song.artist}</td>
                    <td>3:45</td>
                `;

                // Thêm sự kiện click: Khi bấm vào bài nào thì phát bài đó
                row.addEventListener('click', () => {
                    playSong(song);
                });

                songListBody.appendChild(row);
            });
        })
        .catch(err => console.error("Lỗi lấy dữ liệu:", err));

    // Hàm cập nhật giao diện Player bên phải
    function playSong(song) {
        npImage.src = song.image;
        npTitle.textContent = song.title;
        npArtist.textContent = song.artist;
        npLyrics.textContent = song.lyrics;
    }
});