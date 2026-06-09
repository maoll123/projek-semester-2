# 📋 MAHASISWA API - DETAILED DOCUMENTATION

## 🎯 Overview
API untuk mengelola data mahasiswa dengan validasi NRP unik dan jenis kelamin.

## 📊 Database Schema
```sql
CREATE TABLE mahasiswa (
    id_mahasiswa INT PRIMARY KEY AUTO_INCREMENT,
    nrp VARCHAR(20) NOT NULL UNIQUE,
    nama VARCHAR(255) NOT NULL,
    jenis_kelamin ENUM('L', 'P') NOT NULL,
    foto_mahasiswa VARCHAR(255)
);
```

## 🔗 API Endpoints

### 1️⃣ GET /api/mahasiswa
**Mengambil semua data mahasiswa**

| Property | Value |
|----------|-------|
| Method | GET |
| URL | `http://localhost:3000/api/mahasiswa` |
| Response Code | 200 (Success), 500 (Error) |

**Response Example:**
```json
{
  "success": true,
  "message": "Data mahasiswa berhasil diambil",
  "data": [
    {
      "id_mahasiswa": 1,
      "nrp": "31216001",
      "nama": "Ahmad Rahman",
      "jenis_kelamin": "L",
      "foto_mahasiswa": "ahmad-rahman.jpg"
    },
    {
      "id_mahasiswa": 2,
      "nrp": "31216002",
      "nama": "Siti Aminah",
      "jenis_kelamin": "P",
      "foto_mahasiswa": null
    }
  ],
  "total": 2
}
```

---

### 2️⃣ GET /api/mahasiswa/:id
**Mengambil mahasiswa berdasarkan ID**

| Property | Value |
|----------|-------|
| Method | GET |
| URL | `http://localhost:3000/api/mahasiswa/1` |
| Parameter | `id` (required, number) |
| Response Code | 200 (Success), 400 (Bad ID), 404 (Not Found), 500 (Error) |

**Response Example:**
```json
{
  "success": true,
  "message": "Data mahasiswa berhasil diambil",
  "data": {
    "id_mahasiswa": 1,
    "nrp": "31216001",
    "nama": "Ahmad Rahman",
    "jenis_kelamin": "L",
    "foto_mahasiswa": "ahmad-rahman.jpg"
  }
}
```

---

### 3️⃣ POST /api/mahasiswa
**Membuat mahasiswa baru**

| Property | Value |
|----------|-------|
| Method | POST |
| URL | `http://localhost:3000/api/mahasiswa` |
| Content-Type | application/json |
| Response Code | 201 (Created), 400 (Validation Error), 500 (Error) |

**Request Body:**
```json
{
  "nrp": "31216003",
  "nama": "Budi Santoso",
  "jenis_kelamin": "L",
  "foto_mahasiswa": "budi-santoso.jpg"
}
```

**Required Fields:**
- `nrp` (string, unique, not empty)
- `nama` (string, not empty)
- `jenis_kelamin` (string, must be "L" or "P")

**Optional Fields:**
- `foto_mahasiswa` (string, filename)

**Response Example:**
```json
{
  "success": true,
  "message": "Mahasiswa berhasil ditambahkan",
  "data": {
    "id_mahasiswa": 3,
    "nrp": "31216003",
    "nama": "Budi Santoso",
    "jenis_kelamin": "L",
    "foto_mahasiswa": "budi-santoso.jpg"
  }
}
```

**Validation Errors:**
```json
// NRP kosong
{
  "success": false,
  "message": "NRP mahasiswa harus diisi",
  "data": null
}

// Nama kosong
{
  "success": false,
  "message": "Nama mahasiswa harus diisi",
  "data": null
}

// Jenis kelamin invalid
{
  "success": false,
  "message": "Jenis kelamin harus L (Laki-laki) atau P (Perempuan)",
  "data": null
}

// NRP sudah ada
{
  "success": false,
  "message": "NRP sudah terdaftar",
  "data": null
}
```

---

### 4️⃣ PUT /api/mahasiswa/:id
**Mengupdate data mahasiswa**

| Property | Value |
|----------|-------|
| Method | PUT |
| URL | `http://localhost:3000/api/mahasiswa/1` |
| Content-Type | application/json |
| Parameter | `id` (required, number) |
| Response Code | 200 (Success), 400 (Validation), 404 (Not Found), 500 (Error) |

**Request Body:**
```json
{
  "nrp": "31216001",
  "nama": "Ahmad Rahman Putra",
  "jenis_kelamin": "L",
  "foto_mahasiswa": "ahmad-rahman-updated.jpg"
}
```

**Response Example:**
```json
{
  "success": true,
  "message": "Mahasiswa berhasil diperbarui",
  "data": {
    "id_mahasiswa": 1,
    "nrp": "31216001",
    "nama": "Ahmad Rahman Putra",
    "jenis_kelamin": "L",
    "foto_mahasiswa": "ahmad-rahman-updated.jpg"
  }
}
```

---

### 5️⃣ DELETE /api/mahasiswa/:id
**Menghapus mahasiswa**

| Property | Value |
|----------|-------|
| Method | DELETE |
| URL | `http://localhost:3000/api/mahasiswa/1` |
| Parameter | `id` (required, number) |
| Response Code | 200 (Success), 400 (Bad ID), 404 (Not Found), 500 (Error) |

**Response Example:**
```json
{
  "success": true,
  "message": "Mahasiswa berhasil dihapus",
  "data": {
    "id_mahasiswa": 1
  }
}
```

---

## 🧪 Testing Examples

### Create Student Flow:
```bash
# 1. Create mahasiswa baru
POST /api/mahasiswa
{
  "nrp": "31216004",
  "nama": "Dewi Lestari",
  "jenis_kelamin": "P"
}

# 2. Verify mahasiswa dibuat
GET /api/mahasiswa

# 3. Test duplicate NRP (harus error)
POST /api/mahasiswa
{
  "nrp": "31216004",
  "nama": "Another Student",
  "jenis_kelamin": "L"
}
```

### Update Student Flow:
```bash
# 1. Get existing student
GET /api/mahasiswa/1

# 2. Update nama dan foto
PUT /api/mahasiswa/1
{
  "nrp": "31216001",
  "nama": "Ahmad Rahman Updated",
  "jenis_kelamin": "L",
  "foto_mahasiswa": "ahmad-updated.jpg"
}

# 3. Verify update
GET /api/mahasiswa/1
```

---

## ⚠️ Important Notes

1. **NRP Uniqueness**: NRP harus unik di seluruh tabel mahasiswa
2. **Gender Validation**: Hanya menerima "L" (Laki-laki) atau "P" (Perempuan)
3. **Case Insensitive**: Jenis kelamin otomatis di-uppercase
4. **Photo Upload**: `foto_mahasiswa` adalah filename, bukan file actual
5. **Duplicate Detection**: API mendeteksi duplicate NRP dan memberikan error yang jelas

---

## 🔗 Related APIs
- **Web Routes**: `/mahasiswa` - Web interface untuk mahasiswa management

---

## 📝 Postman Collection
Import file: `Mahasiswa-API-Collection.postman_collection.json`

Collection berisi 5 request siap pakai dengan example data yang valid.

---

## 🎯 Gender Code Reference
| Code | Meaning | Description |
|------|---------|-------------|
| `L` | Laki-laki | Male student |
| `P` | Perempuan | Female student |

---

**✅ Mahasiswa API siap digunakan untuk production!**
