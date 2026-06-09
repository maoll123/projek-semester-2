# 🚀 QUICK START GUIDE - API KATEGORI

## 3 Langkah Mudah untuk Mulai Testing API

### LANGKAH 1: Jalankan Server ✅
```bash
cd projeksatu - Copy
npm start
```
Pastikan server running di: `http://localhost:3000`

---

### LANGKAH 2: Import Postman Collection ✅
1. Buka **Postman**
2. Klik **File** → **Import**
3. Pilih file: `Kategori-API-Collection.postman_collection.json`
4. Klik **Import**

---

### LANGKAH 3: Test API ✅
Klik 5 request yang sudah tersedia di sidebar:
- 📥 GET All Categories
- 🔍 GET Category by ID  
- ➕ POST Create New Category
- ✏️ PUT Update Category
- ❌ DELETE Category

---

## 📋 Request Quick Reference

### 1. GET ALL CATEGORIES
```
GET http://localhost:3000/api/kategori
```
**Response:** Array of all categories

---

### 2. GET BY ID
```
GET http://localhost:3000/api/kategori/1
```
**Response:** Single category object

---

### 3. CREATE NEW
```
POST http://localhost:3000/api/kategori
Content-Type: application/json

{
  "nama_kategori": "Elektronik"
}
```
**Response:** Created category with new ID

---

### 4. UPDATE
```
PUT http://localhost:3000/api/kategori/1
Content-Type: application/json

{
  "nama_kategori": "Elektronik Baru"
}
```
**Response:** Updated category data

---

### 5. DELETE
```
DELETE http://localhost:3000/api/kategori/1
```
**Response:** Success confirmation

---

## 🎯 Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| **200** | OK | GET, PUT, DELETE success |
| **201** | Created | POST success |
| **400** | Bad Request | Missing/invalid data |
| **404** | Not Found | ID tidak ada |
| **500** | Server Error | Database error |

---

## 📁 File yang Dibuat/Diubah

✅ **Created:**
- `/routes/api/kategori.js` - API endpoints
- `Kategori-API-Collection.postman_collection.json` - Postman collection
- `API-DOKUMENTASI-LENGKAP.md` - Full documentation

✅ **Updated:**
- `/app.js` - Ditambah API routes registration

---

## 💡 Tips

1. **Untuk testing CREATE/UPDATE** - Copy-paste dari request template, sesuaikan ID/nama
2. **Untuk testing DELETE** - Perhatikan ID yang akan dihapus
3. **Cek Status Code** - Lihat warna di Postman untuk status success/error
4. **Response Panel** - Scroll bawah untuk melihat response lengkap

---

**Siap testing? Buka Postman dan mulai!** 🎉
