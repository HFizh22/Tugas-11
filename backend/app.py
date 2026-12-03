
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from data import data

app = Flask(__name__, static_folder="../frontend", static_url_path="")
CORS(app)

KEYS = {
    "mahasiswa": "mahasiswa_id",
    "mata-kuliah": "mata_kuliah_id",
    "kategori-tugas": "kategori_id",
    "tugas": "tugas_id"
}


# =========================
# HALAMAN UTAMA
# =========================

@app.get("/")
def home():
    return send_from_directory(app.static_folder, "index.html")


# =========================
# HELPER
# =========================

def collection(name):
    return data[name.replace("-", "_")]


# =========================
# DASHBOARD
# GET /api/dashboard
# =========================

@app.get("/api/dashboard")
def dashboard():
    tasks = data["tugas"]

    return jsonify({
        "total_tugas": len(tasks),
        "belum_dikerjakan": sum(
            t["status"] == "Belum Dikerjakan" for t in tasks
        ),
        "sedang_dikerjakan": sum(
            t["status"] == "Sedang Dikerjakan" for t in tasks
        ),
        "selesai": sum(
            t["status"] == "Selesai" for t in tasks
        ),
        "tugas_terbaru": tasks[-5:][::-1]
    }), 200


# =========================
# DAFTAR TUGAS LENGKAP
# GET /api/tugas-lengkap
# =========================

@app.get("/api/tugas-lengkap")
def tugas_lengkap():
    result = []

    for t in data["tugas"]:
        m = next(
            (x for x in data["mahasiswa"]
             if x["mahasiswa_id"] == t["mahasiswa_id"]),
            {}
        )

        mk = next(
            (x for x in data["mata_kuliah"]
             if x["mata_kuliah_id"] == t["mata_kuliah_id"]),
            {}
        )

        k = next(
            (x for x in data["kategori_tugas"]
             if x["kategori_id"] == t["kategori_id"]),
            {}
        )

        result.append({
            **t,
            "nama_mahasiswa": m.get("nama"),
            "nama_mata_kuliah": mk.get("nama_mata_kuliah"),
            "nama_kategori": k.get("nama_kategori")
        })

    return jsonify(result), 200


# =========================
# GET SEMUA DATA
# GET /api/tugas
# GET /api/mahasiswa
# GET /api/mata-kuliah
# GET /api/kategori-tugas
# =========================

@app.get("/api/<name>")
def get_all(name):
    if name not in KEYS:
        return jsonify({"message": "Endpoint tidak ditemukan"}), 404

    return jsonify(collection(name)), 200


# =========================
# DETAIL DATA
# GET /api/tugas/1
# =========================

@app.get("/api/<name>/<int:item_id>")
def get_one(name, item_id):
    if name not in KEYS:
        return jsonify({"message": "Endpoint tidak ditemukan"}), 404

    key = KEYS[name]

    item = next(
        (x for x in collection(name) if x[key] == item_id),
        None
    )

    if item is None:
        return jsonify({"message": "Data tidak ditemukan"}), 404

    return jsonify(item), 200


# =========================
# TAMBAH DATA
# POST /api/tugas
# POST /api/mata-kuliah
# POST /api/kategori-tugas
# =========================

@app.post("/api/<name>")
def create(name):
    if name not in KEYS:
        return jsonify({"message": "Endpoint tidak ditemukan"}), 404

    payload = request.get_json(silent=True) or {}

    if not payload:
        return jsonify({"message": "Body JSON wajib diisi"}), 400

    key = KEYS[name]
    items = collection(name)

    new_id = max(
        [x[key] for x in items],
        default=0
    ) + 1

    payload[key] = new_id
    items.append(payload)

    return jsonify({
        "message": "Data berhasil ditambahkan",
        "data": payload
    }), 201


# =========================
# EDIT DATA
# PUT /api/tugas/1
# PUT /api/mahasiswa/1
# =========================

@app.put("/api/<name>/<int:item_id>")
def update(name, item_id):
    if name not in KEYS:
        return jsonify({"message": "Endpoint tidak ditemukan"}), 404

    payload = request.get_json(silent=True) or {}

    if not payload:
        return jsonify({"message": "Body JSON wajib diisi"}), 400

    key = KEYS[name]

    item = next(
        (x for x in collection(name) if x[key] == item_id),
        None
    )

    if item is None:
        return jsonify({"message": "Data tidak ditemukan"}), 404

    payload.pop(key, None)
    item.update(payload)

    return jsonify({
        "message": "Data berhasil diperbarui",
        "data": item
    }), 200


# =========================
# HAPUS DATA
# DELETE /api/tugas/1
# =========================

@app.delete("/api/<name>/<int:item_id>")
def delete(name, item_id):
    if name not in KEYS:
        return jsonify({"message": "Endpoint tidak ditemukan"}), 404

    key = KEYS[name]
    items = collection(name)

    item = next(
        (x for x in items if x[key] == item_id),
        None
    )

    if item is None:
        return jsonify({"message": "Data tidak ditemukan"}), 404

    items.remove(item)

    return jsonify({
        "message": "Data berhasil dihapus"
    }), 200


# =========================
# MENJALANKAN SERVER
# =========================

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
