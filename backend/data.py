# Data awal aplikasi ScholarSync.
# Sesuai Tugas 9: data disimpan menggunakan List dan Dictionary,
# tanpa database eksternal. Data hanya bertahan selama server berjalan.
data = {
    "mahasiswa": [
        {"mahasiswa_id": 1, "nama": "Nadia Putri Kusuma", "NIM": "2401984512", "email": "nadia@example.com"}
    ],
    "mata_kuliah": [
        {"mata_kuliah_id": 1, "kode_mata_kuliah": "IF001", "nama_mata_kuliah": "Dasar Komputasi Awan", "dosen_pengampu": "Bapak Dosen A"},
        {"mata_kuliah_id": 2, "kode_mata_kuliah": "IF002", "nama_mata_kuliah": "Pemrograman Web", "dosen_pengampu": "Ibu Dosen B"}
    ],
    "kategori_tugas": [
        {"kategori_id": 1, "nama_kategori": "Individu", "deskripsi_kategori": "Tugas yang dikerjakan secara individu"},
        {"kategori_id": 2, "nama_kategori": "Kelompok", "deskripsi_kategori": "Tugas yang dikerjakan secara berkelompok"},
        {"kategori_id": 3, "nama_kategori": "Praktikum", "deskripsi_kategori": "Tugas praktik mata kuliah"},
        {"kategori_id": 4, "nama_kategori": "Proyek", "deskripsi_kategori": "Tugas berbentuk proyek"},
        {"kategori_id": 5, "nama_kategori": "Kuis", "deskripsi_kategori": "Tugas berupa kuis atau latihan"}
    ],
    "tugas": [
        {"tugas_id": 1, "mahasiswa_id": 1, "mata_kuliah_id": 1, "kategori_id": 2,
         "judul": "Tugas Kelompok Komputasi Awan", "deskripsi": "Mengerjakan tugas kelompok",
         "tanggal_dibuat": "2026-12-01", "deadline": "2026-12-10 23:59",
         "status": "Sedang Dikerjakan"},
        {"tugas_id": 2, "mahasiswa_id": 1, "mata_kuliah_id": 2, "kategori_id": 3,
         "judul": "Praktikum Flask", "deskripsi": "Membuat aplikasi backend menggunakan Flask",
         "tanggal_dibuat": "2026-12-01", "deadline": "2026-12-08 23:59",
         "status": "Belum Dikerjakan"}
    ]
}
