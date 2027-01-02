# WordBlast

**English vocabulary games for Vietnamese learners · Trò chơi luyện từ vựng tiếng Anh dành cho người Việt.**

🎮 **Chơi ngay:** https://niodan-f.github.io/WordBlast/

## Tính năng chính

- **Hai trò chơi arcade luyện phản xạ:**
  - **Bắn cá mập** — Gõ đúng từ tiếng Anh theo nghĩa/từ hiển thị để vượt qua từng lượt.
  - **Bắn thiên thạch** — Ôn tập và củng cố ghi nhớ từ vựng (có gợi ý chính tả khi gõ sai nhiều lần).
- **Nhiều lộ trình học tập:**
  - **Oxford 3000** — 300 unit (A1–B2), chia mỗi unit 10 từ.
  - **Oxford 5000** — 500 unit (dùng chung 300 unit Oxford 3000 + 70 unit B2 + 130 unit C1).
  - **Theo chủ đề** — Các bộ từ vựng phân cấp (Du lịch, Ăn uống, Cảm xúc, Công việc, Môi trường, Học tập, v.v.).
  - **Sổ từ vựng cá nhân** — Tự thêm/chỉnh sửa danh sách từ riêng theo định dạng `english = tiếng Việt`.
- **Tùy chỉnh cách chơi:**
  - Tự động chọn unit đang học dở hoặc chọn thủ công theo bộ từ/unit.
  - Chế độ **Gõ theo từ** hoặc **Dịch Việt → Anh**.
  - 3 mức tốc độ: **Dễ (30s)**, **Vừa (9s)**, **Khó (5s)**.
  - Phản hồi âm thanh, tạm dừng nhanh và lưu tiến độ riêng từng trò trực tiếp trên trình duyệt (`localStorage`) — không cần tài khoản hay server.

## Cấu trúc dự án

```text
├── index.html       # Giao diện chính và bố cục trò chơi
├── arcade.css       # Phong cách arcade và bảng màu
├── flight.css       # Hiệu ứng chuyển động không gian / HUD
├── game.js          # Logic hai trò chơi, lộ trình học và lưu tiến độ
├── courses.js       # Bộ từ vựng theo chủ đề (A2–B1+)
├── oxford.js        # Dữ liệu Oxford 3000 & 5000 kèm nghĩa Việt
├── art.js           # Đồ họa SVG minh họa
├── world.js         # Hiệu ứng nền trời / cảnh quan
├── effects.js       # Hiệu ứng âm thanh & hình ảnh khi bắn/sai
├── SOURCES.md       # Chi tiết nguồn dữ liệu & giấy phép Oxford
└── ATTRIBUTION.md   # Ghi công đầy đủ cho từ điển Anh–Việt
```

## Chạy cục bộ

Dự án là static web app thuần HTML/CSS/JS, không cần bước build:

```bash
git clone https://github.com/NioDan-F/WordBlast.git
cd WordBlast
python -m http.server 8000
```

Sau đó mở `http://localhost:8000` trên trình duyệt.

## Nguồn dữ liệu & giấy phép

- **Mã nguồn** ứng dụng được phát hành theo [MIT License](LICENSE).
- Danh sách từ Oxford dựa trên bộ dữ liệu cộng đồng (MIT License — Denis Novikov / `voothi`) và từ điển Anh–Việt của Skypedia (dựa trên MinhQND Dictionary).
- Một số chủ đề sử dụng dữ liệu từ [Corpora](https://github.com/dariusk/corpora).
- Dữ liệu chuyển soạn trong `oxford.js` được chia sẻ theo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Xem thêm [SOURCES.md](SOURCES.md) và [ATTRIBUTION.md](ATTRIBUTION.md).

## Tác giả

**Quyet Ba ([@NioDan-F](https://github.com/NioDan-F))**