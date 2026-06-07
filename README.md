# Website Bò Tơ Tây Ninh Năm Sánh 07

Website nhà hàng **chuẩn SEO**, HTML tĩnh + Tailwind CSS. Mobile-first, tối ưu Local SEO + GEO (AI search).

## 📁 Cấu trúc

```
nam-sanh-07/
├── index.html          # Trang chủ
├── thuc-don.html       # Thực đơn (có Menu schema)
├── gioi-thieu.html     # Giới thiệu (E-E-A-T)
├── khuyen-mai.html     # Khuyến mãi
├── gallery.html        # Gallery hình ảnh (tường ảnh + lightbox)
├── lien-he.html        # Liên hệ & Đặt bàn (form + bản đồ)
├── robots.txt          # Cho phép Google + AI crawler
├── sitemap.xml         # Sơ đồ site cho Google
├── llms.txt            # Mô tả site cho AI search (ChatGPT, Perplexity)
├── site.webmanifest    # PWA manifest
├── netlify.toml        # Cấu hình deploy + headers bảo mật
└── assets/
    ├── css/custom.css
    ├── js/main.js      # Mobile menu + form đặt bàn
    └── images/         # favicon.svg + (TODO: ảnh thật)
```

## 🚀 Chạy thử local

Không cần build. Chỉ cần mở bằng web server tĩnh bất kỳ:

```powershell
# Cách 1: dùng Python (đã cài sẵn trên máy)
cd D:\nam-sanh-07
& "$env:LOCALAPPDATA\Programs\Python\Python312\python.exe" -m http.server 8080
# Mở: http://localhost:8080

# Cách 2: VS Code Live Server extension (chuột phải index.html > Open with Live Server)
```

## 🌐 Deploy Netlify (miễn phí)

1. Kéo–thả thư mục `nam-sanh-07` vào https://app.netlify.com/drop **HOẶC**
2. Push lên GitHub rồi connect repo với Netlify (auto-deploy mỗi lần sửa).
3. Đổi domain trong Netlify (mặc định `*.netlify.app`, hoặc gắn domain riêng).

## ✅ VIỆC CẦN LÀM (thay nội dung mẫu)

> Search & replace toàn bộ project các giá trị placeholder sau:

| Placeholder | Thay bằng |
|---|---|
| `https://namsanh07.com` | Domain thật của bạn (canonical, OG, sitemap, robots, llms.txt) |
| ~~SĐT~~ ✅ Đã điền: 091 156 68 69 | (xong) |
| ~~Địa chỉ~~ ✅ Đã điền: Số 2 Lê Đức Thọ, Từ Liêm, Hà Nội | (xong) |
| `"latitude": "21.0322"`, `"longitude": "105.7745"` | Toạ độ GPS thật (lấy từ Google Maps) |
| `"ratingValue": "4.7"`, `"reviewCount": "318"` | Số sao + lượt đánh giá thật trên Google |
| Ảnh demo từ `themealdb.com` | Ảnh món/quán thật của bạn (xem mục Ảnh bên dưới) |
| Link Facebook/Google trong `sameAs` | Link mạng xã hội thật |
| Giá & tên món trong `thuc-don.html` (cả HTML lẫn JSON-LD Menu) | Menu thật |

### Ảnh
- Ảnh hiện tại là **ảnh demo lấy từ themealdb.com** (chỉ để xem bố cục). Thay bằng ảnh món/quán thật của bạn.
- Đặt ảnh vào `assets/images/`. Tạo **`og-image.jpg` (1200×630)** cho ảnh chia sẻ mạng xã hội.
- Thay mọi `src="https://www.themealdb.com/..."` bằng đường dẫn ảnh thật (vd `/assets/images/bo-nuong-lui-sa.webp`).
- **Giữ thuộc tính `width` + `height`** trên mỗi ảnh (chống layout nhảy – tốt cho CWV/CLS).
- Nén ảnh sang **WebP** để tải nhanh (dùng https://squoosh.app).

### Form đặt bàn
Form hiện là **demo** (chỉ log ra console). Để nhận đơn thật, chọn 1 cách trong `lien-he.html`:
- **Netlify Forms**: thêm `netlify` vào thẻ `<form>` → đơn về dashboard Netlify.
- **Formspree**: đổi `action` của form thành endpoint Formspree.
- **Telegram**: gọi Bot API (bạn đã có `TELEGRAM_BOT_TOKEN` ở dự án QR menu — tái sử dụng được).

## 🔍 Đã tối ưu SEO sẵn

- ✅ Title + meta description riêng, đúng độ dài cho từng trang
- ✅ 1 thẻ H1 / trang, heading phân cấp đúng (H1→H2→H3)
- ✅ Canonical đúng từng trang
- ✅ Open Graph + Twitter Card + **og:image** (botoquanmoc.com thiếu cái này)
- ✅ **Schema JSON-LD**: Restaurant, Menu, BreadcrumbList, WebSite, AggregateRating
- ✅ Ảnh có `alt` mô tả + `width`/`height` + `loading="lazy"`
- ✅ `robots.txt` + `sitemap.xml` + `llms.txt` (cho AI search)
- ✅ Mobile-first, responsive, có menu di động
- ✅ NAP nhất quán (tên/địa chỉ/SĐT giống nhau mọi trang)
- ✅ Internal link sạch (không lỗi double-slash như botoquanmoc.com)
- ✅ Bản đồ Google nhúng + link review Google (Place ID Năm Sánh 07)

## 📈 Sau khi deploy

1. **Google Search Console**: thêm site, submit `sitemap.xml`.
2. **Google Business Profile**: cập nhật website link = domain mới.
3. Đo tốc độ: https://pagespeed.web.dev (hoặc `/seo google pagespeed <url>` nếu đã cấu hình API key).
4. Re-audit bằng plugin: `/seo audit https://<domain-moi>`.

---
Tạo bởi Claude Code · Tối ưu theo Google Quality Guidelines + GEO 2026
