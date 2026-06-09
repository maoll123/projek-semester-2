# 📋 PRODUK API - DETAILED DOCUMENTATION

## 🎯 Overview
API untuk mengelola produk dengan relasi ke kategori. Setiap produk memiliki informasi kategori yang di-join secara otomatis.

## 📊 Database Schema
```sql
CREATE TABLE produk (
    id_produk INT PRIMARY KEY AUTO_INCREMENT,
    nama_produk VARCHAR(255) NOT NULL,
    harga DECIMAL(10,2) NOT NULL,
    id_kategori INT NOT NULL,
    gambar_produk VARCHAR(255),
    FOREIGN KEY (id_kategori) REFERENCES kategori(id_kategori)
);
```

## 🔗 API Endpoints

### 1️⃣ GET /api/produk
**Mengambil semua produk dengan informasi kategori**

| Property | Value |
|----------|-------|
| Method | GET |
| URL | `http://localhost:3000/api/produk` |
| Response Code | 200 (Success), 500 (Error) |

**Response Example:**
```json
{
  "success": true,
  "message": "Data produk berhasil diambil",
  "data": [
    {
      "id_produk": 1,
      "nama_produk": "Laptop Gaming",
      "harga": 15000000,
      "id_kategori": 1,
      "gambar_produk": "laptop-gaming.jpg",
      "nama_kategori": "Elektronik"
    },
    {
      "id_produk": 2,
      "nama_produk": "Meja Kantor",
      "harga": 2500000,
      "id_kategori": 2,
      "gambar_produk": "meja-kantor.jpg",
      "nama_kategori": "Furniture"
    }
  ],
  "total": 2
}
```

---

### 2️⃣ GET /api/produk/:id
**Mengambil produk berdasarkan ID**

| Property | Value |
|----------|-------|
| Method | GET |
| URL | `http://localhost:3000/api/produk/1` |
| Parameter | `id` (required, number) |
| Response Code | 200 (Success), 400 (Bad ID), 404 (Not Found), 500 (Error) |

**Response Example:**
```json
{
  "success": true,
  "message": "Data produk berhasil diambil",
  "data": {
    "id_produk": 1,
    "nama_produk": "Laptop Gaming",
    "harga": 15000000,
    "id_kategori": 1,
    "gambar_produk": "laptop-gaming.jpg",
    "nama_kategori": "Elektronik"
  }
}
```

---

### 3️⃣ POST /api/produk
**Membuat produk baru**

| Property | Value |
|----------|-------|
| Method | POST |
| URL | `http://localhost:3000/api/produk` |
| Content-Type | application/json |
| Response Code | 201 (Created), 400 (Validation Error), 500 (Error) |

**Request Body:**
```json
{
  "nama_produk": "Mouse Gaming",
  "harga": 500000,
  "id_kategori": 1,
  "gambar_produk": "mouse-gaming.jpg"
}
```

**Required Fields:**
- `nama_produk` (string, min 1 char, not empty)
- `harga` (number, positive)
- `id_kategori` (number, must exist in kategori table)

**Optional Fields:**
- `gambar_produk` (string, filename)

**Response Example:**
```json
{
  "success": true,
  "message": "Produk berhasil ditambahkan",
  "data": {
    "id_produk": 3,
    "nama_produk": "Mouse Gaming",
    "harga": 500000,
    "id_kategori": 1,
    "gambar_produk": "mouse-gaming.jpg",
    "nama_kategori": "Elektronik"
  }
}
```

**Validation Errors:**
```json
// Nama produk kosong
{
  "success": false,
  "message": "Nama produk harus diisi",
  "data": null
}

// Harga invalid
{
  "success": false,
  "message": "Harga produk harus berupa angka positif",
  "data": null
}

// Kategori tidak ada
{
  "success": false,
  "message": "Kategori tidak ditemukan",
  "data": null
}
```

---

### 4️⃣ PUT /api/produk/:id
**Mengupdate produk**

| Property | Value |
|----------|-------|
| Method | PUT |
| URL | `http://localhost:3000/api/produk/1` |
| Content-Type | application/json |
| Parameter | `id` (required, number) |
| Response Code | 200 (Success), 400 (Validation), 404 (Not Found), 500 (Error) |

**Request Body:**
```json
{
  "nama_produk": "Mouse Gaming RGB",
  "harga": 750000,
  "id_kategori": 1,
  "gambar_produk": "mouse-gaming-rgb.jpg"
}
```

**Response Example:**
```json
{
  "success": true,
  "message": "Produk berhasil diperbarui",
  "data": {
    "id_produk": 1,
    "nama_produk": "Mouse Gaming RGB",
    "harga": 750000,
    "id_kategori": 1,
    "gambar_produk": "mouse-gaming-rgb.jpg",
    "nama_kategori": "Elektronik"
  }
}
```

---

### 5️⃣ DELETE /api/produk/:id
**Menghapus produk**

| Property | Value |
|----------|-------|
| Method | DELETE |
| URL | `http://localhost:3000/api/produk/1` |
| Parameter | `id` (required, number) |
| Response Code | 200 (Success), 400 (Bad ID), 404 (Not Found), 500 (Error) |

**Response Example:**
```json
{
  "success": true,
  "message": "Produk berhasil dihapus",
  "data": {
    "id_produk": 1
  }
}
```

---

## 🧪 Testing Examples

### Create Product Flow:
```bash
# 1. Pastikan ada kategori
GET /api/kategori

# 2. Create produk dengan id_kategori yang valid
POST /api/produk
{
  "nama_produk": "Keyboard Mechanical",
  "harga": 1200000,
  "id_kategori": 1
}

# 3. Verify produk dibuat
GET /api/produk
```

### Update Product Flow:
```bash
# 1. Get existing product
GET /api/produk/1

# 2. Update dengan data baru
PUT /api/produk/1
{
  "nama_produk": "Keyboard Mechanical RGB",
  "harga": 1500000,
  "id_kategori": 1
}

# 3. Verify update
GET /api/produk/1
```

---

## ⚠️ Important Notes

1. **Foreign Key Constraint**: `id_kategori` harus merujuk ke kategori yang ada
2. **Price Validation**: Harga harus angka positif
3. **Image Upload**: `gambar_produk` adalah filename, bukan file actual (upload via web interface)
4. **Category Join**: Response selalu include `nama_kategori` dari relasi
5. **Data Types**: Pastikan harga dikirim sebagai number, bukan string

---

## 🔗 Related APIs
- **Kategori API**: `/api/kategori` - Untuk manage kategori yang direferensikan
- **Web Routes**: `/produk` - Web interface untuk produk management

---

## 📝 Postman Collection
Import file: `Produk-API-Collection.postman_collection.json`

Collection berisi 5 request siap pakai dengan example data yang valid.

---

**✅ Produk API siap digunakan untuk production!**
