# ScholarSync – Tugas 11 (Anggota 2)

Starter implementasi frontend dan backend berdasarkan aplikasi Student Task Management System pada Tugas 9.

## Teknologi
- Backend: Python Flask
- Frontend: HTML, CSS, JavaScript
- Komunikasi: HTTP REST API menggunakan `fetch()`
- Data: Python List dan Dictionary (tanpa database)

## Menjalankan aplikasi
1. Pastikan Python 3 sudah terpasang.
2. Masuk ke folder `backend`.
3. Buat virtual environment (opsional):
   - Windows: `python -m venv venv`
   - Windows: `venv\\Scripts\\activate`
4. Install dependensi: `pip install -r requirements.txt`
5. Jalankan server: `python app.py`
6. Buka browser ke `http://127.0.0.1:5000`.

## Endpoint API
| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/mahasiswa` | Melihat semua mahasiswa |
| POST | `/api/mahasiswa` | Menambah mahasiswa |
| GET | `/api/mahasiswa/<id>` | Melihat detail mahasiswa |
| PUT | `/api/mahasiswa/<id>` | Mengubah mahasiswa |
| DELETE | `/api/mahasiswa/<id>` | Menghapus mahasiswa |
| GET/POST | `/api/mata-kuliah` | Melihat / menambah mata kuliah |
| GET/PUT/DELETE | `/api/mata-kuliah/<id>` | Detail / ubah / hapus mata kuliah |
| GET/POST | `/api/kategori-tugas` | Melihat / menambah kategori |
| GET/PUT/DELETE | `/api/kategori-tugas/<id>` | Detail / ubah / hapus kategori |
| GET/POST | `/api/tugas` | Melihat / menambah tugas |
| GET/PUT/DELETE | `/api/tugas/<id>` | Detail / ubah / hapus tugas |
| GET | `/api/tugas-lengkap` | Tugas beserta nama mahasiswa, mata kuliah, kategori |
| GET | `/api/dashboard` | Ringkasan jumlah tugas berdasarkan status |

## Catatan penting
- Ini adalah implementasi awal yang dapat dikembangkan bertahap sampai minggu ke-13.
- Login/register pada desain Tugas 11 belum dihubungkan ke autentikasi sungguhan. Jangan gunakan data pribadi atau password asli.
- Data tersimpan di memori. Data akan kembali ke data awal ketika server dimatikan/restart, sesuai batasan tanpa database pada Tugas 9.
- Sebelum dikumpulkan, lakukan pengujian semua endpoint dan lengkapi screenshot hasil pengujian.
"# Tugas-11" 
