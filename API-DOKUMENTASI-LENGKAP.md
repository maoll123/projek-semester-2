# 📚 PANDUAN LENGKAP API KATEGORI DENGAN POSTMAN

## 📋 Daftar Isi
1. [Analisis Project](#analisis-project)
2. [Struktur API](#struktur-api)
3. [Persiapan Awal](#persiapan-awal)
4. [Setup Postman](#setup-postman)
5. [Testing API](#testing-api)
6. [Endpoint Documentation](#endpoint-documentation)

---

## 1. ANALISIS PROJECT {#analisis-project}

### Struktur Folder Project Anda:
```
projeksatu - Copy/
├── app.js                          # Entry point aplikasi
├── package.json                    # Dependencies
├── routes/
│   ├── kategori.js                 # Routes web (dengan session auth)
│   └── api/
│       └── kategori.js             # Routes API (REST) ✅ BARU
├── model/
│   └── model_kategori.js           # Database model
└── config/
    └── database.js                 # Database connection
```

### Perbandingan Routes Web vs API:

| Fitur | Routes Web | Routes API |
|-------|-----------|-----------|
| Authentication | Session (login required) | Tanpa session |
| Response | HTML (render views) | JSON |
| Redirect | Yes | No |
| Flash Messages | Yes | No |
| HTTP Methods | GET, POST | GET, POST, PUT, DELETE |

---

## 2. STRUKTUR API {#struktur-api}

### Endpoint Summary:
```
GET    /api/kategori           → Ambil semua kategori
GET    /api/kategori/:id       → Ambil kategori by ID
POST   /api/kategori           → Buat kategori baru
PUT    /api/kategori/:id       → Update kategori
DELETE /api/kategori/:id       → Hapus kategori
```

### Response Format:
**Successful Response (201/200):**
```json
{
  "success": true,
  "message": "Data kategori berhasil diambil",
  "data": {
    "id_kategori": 1,
    "nama_kategori": "Elektronik"
  },
  "total": 1
}
```

**Error Response (400/404/500):**
```json
{
  "success": false,
  "message": "Kategori tidak ditemukan",
  "data": null,
  "error": "error message detail"
}
```

---

## 3. PERSIAPAN AWAL {#persiapan-awal}

### ✅ Langkah 1: Update app.js (SUDAH SELESAI)
File `app.js` sudah diperbarui untuk mendaftarkan API routes:
```javascript
// API Routes
var apiKategoriRouter = require('./routes/api/kategori');
app.use('/api/kategori', apiKategoriRouter);
```

### ✅ Langkah 2: Buat File API (SUDAH SELESAI)
File `/routes/api/kategori.js` sudah dibuat dengan endpoint lengkap.

### ✅ Langkah 3: Verifikasi Database
Pastikan tabel `kategori` sudah ada di database dengan struktur:
```sql
CREATE TABLE kategori (
    id_kategori INT PRIMARY KEY AUTO_INCREMENT,
    nama_kategori VARCHAR(100) NOT NULL
);
```

### Langkah 4: Jalankan Server
```bash
# Di folder projeksatu - Copy
npm install  # Jika ada dependency baru (jika perlu)
npm start
# atau
node app.js
```

Pastikan server berjalan di port `3000`:
```
Server running at http://localhost:3000
```

---

## 4. SETUP POSTMAN {#setup-postman}

### 📥 Metode 1: Import Collection (PALING CEPAT)

#### A. Download Postman Collection
1. Lihat file: `Kategori-API-Collection.postman_collection.json` di folder project
2. Buka Postman
3. Klik **"File"** → **"Import"**
4. Pilih file `Kategori-API-Collection.postman_collection.json`
5. Klik **"Import"**

#### B. Verifikasi Import
- Lihat di sidebar kiri, akan ada collection bernama **"Kategori API Collection"**
- Akan ada 5 request siap pakai

---

### 📋 Metode 2: Setup Manual

#### Step 1: Buat Collection Baru
1. Buka Postman
2. Klik **"Collections"** (sidebar kiri)
3. Klik **"+"** → **"Create Collection"**
4. Beri nama: **"Kategori API"**
5. Klik **"Create"**

#### Step 2: Tambahkan Request 1 - GET All
1. Klik **"Add Request"** di collection
2. Beri nama: **"1. GET All Categories"**
3. Pilih method: **GET**
4. Masukkan URL: `http://localhost:3000/api/kategori`
5. Tab **"Headers"**, tambah:
   - Key: `Accept`
   - Value: `application/json`
6. Klik **"Save"**

#### Step 3: Tambahkan Request 2 - GET by ID
1. Klik **"Add Request"** lagi
2. Beri nama: **"2. GET Category by ID"**
3. Pilih method: **GET**
4. Masukkan URL: `http://localhost:3000/api/kategori/1`
5. Klik **"Save"**

#### Step 4: Tambahkan Request 3 - POST Create
1. Klik **"Add Request"**
2. Beri nama: **"3. POST Create New Category"**
3. Pilih method: **POST**
4. Masukkan URL: `http://localhost:3000/api/kategori`
5. Tab **"Headers"**, tambah:
   - Key: `Content-Type`
   - Value: `application/json`
6. Tab **"Body"**, pilih **"raw"** dan **"JSON"**
7. Masukkan JSON:
```json
{
  "nama_kategori": "Elektronik"
}
```
8. Klik **"Save"**

#### Step 5: Tambahkan Request 4 - PUT Update
1. Klik **"Add Request"**
2. Beri nama: **"4. PUT Update Category"**
3. Pilih method: **PUT**
4. Masukkan URL: `http://localhost:3000/api/kategori/1`
5. Tab **"Headers"**, tambah:
   - Key: `Content-Type`
   - Value: `application/json`
6. Tab **"Body"**, pilih **"raw"** dan **"JSON"**
7. Masukkan JSON:
```json
{
  "nama_kategori": "Elektronik Baru"
}
```
8. Klik **"Save"**

#### Step 6: Tambahkan Request 5 - DELETE
1. Klik **"Add Request"**
2. Beri nama: **"5. DELETE Category"**
3. Pilih method: **DELETE**
4. Masukkan URL: `http://localhost:3000/api/kategori/1`
5. Klik **"Save"**

---

## 5. TESTING API {#testing-api}

### 🧪 Skenario Testing Lengkap

#### A. Test GET All Categories
```
1. Klik request: "1. GET All Categories"
2. Klik tombol "Send"
3. Lihat Response di bawah
```

**Expected Response (Status 200):**
```json
{
  "success": true,
  "message": "Data kategori berhasil diambil",
  "data": [
    {
      "id_kategori": 1,
      "nama_kategori": "Elektronik"
    }
  ],
  "total": 1
}
```

---

#### B. Test GET by ID
```
1. Klik request: "2. GET Category by ID"
2. Ubah URL dari: /api/kategori/1 → /api/kategori/1 (atau ID lain)
3. Klik "Send"
```

**Expected Response (Status 200):**
```json
{
  "success": true,
  "message": "Data kategori berhasil diambil",
  "data": {
    "id_kategori": 1,
    "nama_kategori": "Elektronik"
  }
}
```

**Jika ID tidak ditemukan (Status 404):**
```json
{
  "success": false,
  "message": "Kategori tidak ditemukan",
  "data": null
}
```

---

#### C. Test POST Create New Category
```
1. Klik request: "3. POST Create New Category"
2. Ubah body JSON:
   "nama_kategori": "Furniture" (ganti sesuai keinginan)
3. Klik "Send"
```

**Expected Response (Status 201):**
```json
{
  "success": true,
  "message": "Kategori berhasil ditambahkan",
  "data": {
    "id_kategori": 2,
    "nama_kategori": "Furniture"
  }
}
```

**Error - Nama kosong (Status 400):**
```json
{
  "success": false,
  "message": "Nama kategori harus diisi",
  "data": null
}
```

---

#### D. Test PUT Update Category
```
1. Klik request: "4. PUT Update Category"
2. Ubah ID di URL: /api/kategori/1 (ganti sesuai ID)
3. Ubah nama_kategori di body
4. Klik "Send"
```

**Expected Response (Status 200):**
```json
{
  "success": true,
  "message": "Kategori berhasil diperbarui",
  "data": {
    "id_kategori": 1,
    "nama_kategori": "Elektronik Baru"
  }
}
```

---

#### E. Test DELETE Category
```
1. Klik request: "5. DELETE Category"
2. Ubah ID di URL: /api/kategori/1 (ganti sesuai ID)
3. Klik "Send"
```

**Expected Response (Status 200):**
```json
{
  "success": true,
  "message": "Kategori berhasil dihapus",
  "data": {
    "id_kategori": 1
  }
}
```

---

## 6. ENDPOINT DOCUMENTATION {#endpoint-documentation}

### 1️⃣ GET /api/kategori
**Deskripsi:** Mengambil semua data kategori

| Property | Value |
|----------|-------|
| Method | GET |
| URL | `http://localhost:3000/api/kategori` |
| Authentication | Tidak diperlukan |
| Response Code | 200 (Success), 500 (Error) |

**Response Sukses:**
```json
{
  "success": true,
  "message": "Data kategori berhasil diambil",
  "data": [
    {
      "id_kategori": 1,
      "nama_kategori": "Elektronik"
    },
    {
      "id_kategori": 2,
      "nama_kategori": "Furniture"
    }
  ],
  "total": 2
}
```

---

### 2️⃣ GET /api/kategori/:id
**Deskripsi:** Mengambil data kategori berdasarkan ID

| Property | Value |
|----------|-------|
| Method | GET |
| URL | `http://localhost:3000/api/kategori/1` |
| Parameter | `id` (required, number) |
| Authentication | Tidak diperlukan |
| Response Code | 200 (Success), 400 (Bad Request), 404 (Not Found), 500 (Error) |

**Path Parameter:**
```
:id → ID kategori yang dicari (contoh: 1, 2, 3, dll)
```

**Response Sukses:**
```json
{
  "success": true,
  "message": "Data kategori berhasil diambil",
  "data": {
    "id_kategori": 1,
    "nama_kategori": "Elektronik"
  }
}
```

**Response Error (ID Invalid):**
```json
{
  "success": false,
  "message": "ID kategori tidak valid",
  "data": null
}
```

**Response Error (Not Found):**
```json
{
  "success": false,
  "message": "Kategori tidak ditemukan",
  "data": null
}
```

---

### 3️⃣ POST /api/kategori
**Deskripsi:** Membuat kategori baru

| Property | Value |
|----------|-------|
| Method | POST |
| URL | `http://localhost:3000/api/kategori` |
| Content-Type | application/json |
| Authentication | Tidak diperlukan |
| Response Code | 201 (Created), 400 (Bad Request), 500 (Error) |

**Request Body:**
```json
{
  "nama_kategori": "Elektronik"
}
```

**Required Fields:**
- `nama_kategori` (string, min 1 character, tidak boleh kosong)

**Response Sukses (Status 201):**
```json
{
  "success": true,
  "message": "Kategori berhasil ditambahkan",
  "data": {
    "id_kategori": 3,
    "nama_kategori": "Elektronik"
  }
}
```

**Response Error (Validation):**
```json
{
  "success": false,
  "message": "Nama kategori harus diisi",
  "data": null
}
```

---

### 4️⃣ PUT /api/kategori/:id
**Deskripsi:** Memperbarui data kategori

| Property | Value |
|----------|-------|
| Method | PUT |
| URL | `http://localhost:3000/api/kategori/1` |
| Content-Type | application/json |
| Parameter | `id` (required, number) |
| Authentication | Tidak diperlukan |
| Response Code | 200 (Success), 400 (Bad Request), 404 (Not Found), 500 (Error) |

**Path Parameter:**
```
:id → ID kategori yang akan diupdate
```

**Request Body:**
```json
{
  "nama_kategori": "Elektronik Baru"
}
```

**Required Fields:**
- `nama_kategori` (string, min 1 character, tidak boleh kosong)

**Response Sukses:**
```json
{
  "success": true,
  "message": "Kategori berhasil diperbarui",
  "data": {
    "id_kategori": 1,
    "nama_kategori": "Elektronik Baru"
  }
}
```

**Response Error (Not Found):**
```json
{
  "success": false,
  "message": "Kategori tidak ditemukan",
  "data": null
}
```

---

### 5️⃣ DELETE /api/kategori/:id
**Deskripsi:** Menghapus kategori

| Property | Value |
|----------|-------|
| Method | DELETE |
| URL | `http://localhost:3000/api/kategori/1` |
| Parameter | `id` (required, number) |
| Authentication | Tidak diperlukan |
| Response Code | 200 (Success), 400 (Bad Request), 404 (Not Found), 500 (Error) |

**Path Parameter:**
```
:id → ID kategori yang akan dihapus
```

**Response Sukses:**
```json
{
  "success": true,
  "message": "Kategori berhasil dihapus",
  "data": {
    "id_kategori": 1
  }
}
```

**Response Error (Not Found):**
```json
{
  "success": false,
  "message": "Kategori tidak ditemukan",
  "data": null
}
```

---

## 📝 CHECKLIST IMPLEMENTASI

- ✅ API file dibuat: `/routes/api/kategori.js`
- ✅ app.js diupdate dengan API routes
- ✅ Postman collection siap: `Kategori-API-Collection.postman_collection.json`
- ⏳ Jalankan server: `npm start`
- ⏳ Import collection ke Postman
- ⏳ Test semua endpoint

---

## 🔧 TROUBLESHOOTING

### Masalah: "Cannot GET /api/kategori"
**Solusi:**
1. Pastikan server sudah running (`npm start`)
2. Pastikan URL benar: `http://localhost:3000/api/kategori`
3. Check app.js sudah include API routes

### Masalah: "Connection refused"
**Solusi:**
1. Start server terlebih dahulu
2. Pastikan port 3000 tidak digunakan aplikasi lain
3. Cek di terminal apakah ada error saat server start

### Masalah: "Kategori tidak ditemukan"
**Solusi:**
1. Pastikan database sudah ada data kategori
2. Gunakan GET /api/kategori terlebih dahulu untuk melihat ID
3. Gunakan ID yang valid di parameter

### Masalah: "nama_kategori harus diisi"
**Solusi:**
1. Pastikan body request berisi field `nama_kategori`
2. Pastikan `nama_kategori` tidak kosong
3. Check Content-Type header adalah `application/json`

---

## 📞 SUMMARY

Anda sekarang memiliki:
1. ✅ API RESTful yang lengkap dan professional
2. ✅ Postman collection siap pakai
3. ✅ Dokumentasi lengkap dengan examples
4. ✅ Error handling yang baik
5. ✅ Input validation untuk keamanan

**Next Steps:**
1. Jalankan server
2. Import Postman collection
3. Test semua endpoint
4. Integrasikan dengan aplikasi frontend Anda

---

**Dibuat dengan profesionalisme tinggi untuk production-ready API** 🚀
