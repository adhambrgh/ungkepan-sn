# Catatan Interview — Proyek Ungkepan SN

## Ringkasan proyek

E-commerce makanan (ayam ungkep) — **Laravel API-only + React SPA**.

| Bagian | Detail |
|---|---|
| Backend | Laravel, API-only (tanpa Blade/Vite). 104 baris rute di `routes/api.php` |
| Frontend | React 19 + Vite + TypeScript |
| Styling | Tailwind CSS v4 |
| State | Zustand (`authStore`, `cartStore`, `favoritesStore`) |
| Form | React Hook Form + Zod |
| Peta | Leaflet (alamat user) |
| DB | MySQL (Laragon), ~28 migrasi |
| Auth | Token custom di tabel `api_tokens` + middleware `CustomerAuth`, `AdminAuth` |
| Pembayaran | Midtrans (`midtrans/midtrans-php`) + COD + pickup/delivery |
| Realtime | SSE stok (`StockStreamController::stream`), cache snapshot 5 detik |

### Struktur folder
```
UngkepanSn/
├── start.bat
├── ungkepan-sn-backend/    # Laravel API-only
└── ungkepan-sn-frontend/   # React + Vite SPA
```

### Tabel utama (migrasi)
users, user_addresses, products, categories, orders, order_items,
cart_items, favorites, promos, promo_usages, reviews, site_contents,
payment_configs, admins, api_tokens, password_reset_tokens, dashboard_cache.

### Alur status order
```
pending_payment -> processed -> shipped -> completed
pickup: processed -> completed
```

### Endpoint penting
- `GET/POST /products.php`, `GET /categories.php`
- `POST /orders.php`, `/orders-snap-token.php`, `/orders-callback.php`
- `GET /stock-snapshot.php` (SSE stream juga tersedia)
- `POST /login.php`, `/google.php`
- Admin: `/admin/login.php` + controller di `app/Http/Controllers/Admin/`

---

## Q&A yang kemungkinan ditanya

**1. Kenapa API-only + SPA?**
Backend dan frontend dipisah. Kontrak JSON jelas, frontend bisa di-deploy terpisah,
backend tidak pegang view.

**2. Kenapa endpoint pakai nama `.php`?**
Kompatibilitas kontrak rute & JSON dengan sistem lama. (Lihat komentar di `routes/api.php`.)

**3. Auth pakai apa?**
Token disimpan di tabel `api_tokens`, diverifikasi lewat middleware `CustomerAuth`
dan `AdminAuth`. Bukan Sanctum/JWT.
Trade-off: sederhana & penuh kontrol, tapi harus maintain sendiri (expiry, revoke, refresh).

**4. Bagaimana alur pembayaran?**
- Midtrans: buat Snap token (`/orders-snap-token.php`) -> user bayar di Snap ->
  Midtrans kirim callback (`/orders-callback.php`) -> verifikasi -> update status order.
- COD: bypass pembayaran online.
- Ada `payment_configs` dan `PaymentAdminController` untuk atur konfigurasi pembayaran.

**5. Bagaimana realtime stok?**
SSE di `StockStreamController::stream`. Snapshot di-cache 5 detik (`Cache::remember`),
ada keep-alive karena koneksi SSE idle bisa diputus proxy.

**6. Bug tersulit?**
Commit terakhir: perbaikan alur COD pickup, gambar order item, cetak struk,
notifikasi pickup vs delivery. Jelaskan root cause + cara debug (cek log, reproduksi).

**7. Keamanan?**
- Middleware auth per role (customer/admin).
- Throttle: `throttle:api`, `throttle:login`.
- Sanitasi input: `Sanitize::text(...)`.
- CORS middleware custom (`app/Http/Middleware/Cors.php`) untuk SPA.
- Secret (Midtrans, dll) di `.env` — jangan ditampilkan saat demo.

**8. Kenapa pakai Zustand?**
State global ringan (auth, cart, favorites) tanpa boilerplate Redux.

**9. Kenapa React Hook Form + Zod?**
Validasi form type-safe, schema Zod dipakai bareng `@hookform/resolvers`.

**10. Kenapa Leaflet?**
Input/pilih alamat user berbasis peta (koordinat maps + region fields di `user_addresses`).

**11. Apa itu `dashboard_cache`?**
Cache hasil agregasi dashboard admin supaya query berat tidak dijalankan tiap request.

**12. Bagaimana promo bekerja?**
Tabel `promos` + `promo_usages` (catat pemakaian per user), diskon disimpan di `orders.discount`.

---

## Demo flow yang bisa ditunjukkan
1. Home -> Products -> Product Detail (stok, serving steps).
2. Cart -> Checkout (alamat via peta, pilih pickup/delivery, promo, pembayaran).
3. Order dibuat -> Snap token / COD.
4. Admin login `/admin` -> kelola produk, order, review, konten, pembayaran.
5. Cetak struk + dashboard.

---

## Catatan jujur (hati-hati blunder)
- `README.md` backend masih template Laravel default — belum ada dokumentasi proyek asli
  (dokumentasi ada di `ungkepan-sn-frontend/SETUP.md`).
- Belum dicek apakah folder `tests` berisi tes otomatis.
- `api/client.ts` frontend punya kandidat URL probe untuk dev lokal + cache di sessionStorage.
- `database/schema.sql` hanya dokumentasi; sumber kebenaran = migrasi Laravel.

## Jangan ditampilkan
- Isi `.env` / API key (Midtrans, OpenRouter, 9Router, Figma).
