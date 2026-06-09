# 📊 VISUALISASI ALUR API KATEGORI

## Alur Request-Response

```
┌─────────────────────────────────────────────────────────────────┐
│                     CLIENT (POSTMAN)                            │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                    HTTP REQUEST
                    (GET, POST, PUT, DELETE)
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│              ROUTES/API/KATEGORI.JS (HANDLER)                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ • Validasi Input                                          │  │
│  │ • Check ID (jika ada parameter)                          │  │
│  │ • Business Logic                                         │  │
│  └───────────────────────────────────────────────────────────┘  │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                  Call Model Methods
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│           MODEL/MODEL_KATEGORI.JS (DATA LAYER)                  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ getAll()      → SELECT * FROM kategori                  │  │
│  │ getById(id)   → SELECT * FROM kategori WHERE id = ?     │  │
│  │ create(data)  → INSERT INTO kategori ...                │  │
│  │ update(id)    → UPDATE kategori SET ... WHERE id = ?    │  │
│  │ delete(id)    → DELETE FROM kategori WHERE id = ?       │  │
│  └───────────────────────────────────────────────────────────┘  │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                      DATABASE
                    (MySQL/MariaDB)
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                    TABLE KATEGORI                               │
│  ┌──────────────┬─────────────────────────────────────────┐    │
│  │ id_kategori  │ nama_kategori                           │    │
│  ├──────────────┼─────────────────────────────────────────┤    │
│  │ 1            │ Elektronik                              │    │
│  │ 2            │ Furniture                               │    │
│  │ 3            │ Pakaian                                 │    │
│  └──────────────┴─────────────────────────────────────────┘    │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                    Return Data/Result
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│            GENERATE JSON RESPONSE (ROUTES/API)                  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ {                                                         │  │
│  │   "success": true,                                        │  │
│  │   "message": "...",                                       │  │
│  │   "data": {...},                                          │  │
│  │   "error": null                                           │  │
│  │ }                                                         │  │
│  └───────────────────────────────────────────────────────────┘  │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                   HTTP RESPONSE
              (200, 201, 400, 404, 500)
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                     POSTMAN CLIENT                              │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ • Status Code: 200 ✅                                     │  │
│  │ • Headers: application/json                              │  │
│  │ • Body: JSON Response (Pretty printed)                   │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Endpoint Flow Diagram

### GET /api/kategori (Get All)
```
REQUEST
   │
   ▼
kategoriModel.getAll()
   │
   ▼
SELECT * FROM kategori
   │
   ▼
RESPONSE 200 {data: [...]}
```

### GET /api/kategori/:id (Get By ID)
```
REQUEST (id=1)
   │
   ▼
Validate ID (numeric?)
   │
   ├─ NO ──▶ RESPONSE 400 "ID tidak valid"
   │
   └─ YES ──▶ kategoriModel.getById(1)
              │
              ▼
         SELECT * FROM kategori WHERE id=1
              │
              ├─ Found ──▶ RESPONSE 200 {data: {...}}
              │
              └─ Not Found ──▶ RESPONSE 404 "Kategori tidak ditemukan"
```

### POST /api/kategori (Create)
```
REQUEST {nama_kategori: "..."}
   │
   ▼
Validate nama_kategori (not empty?)
   │
   ├─ EMPTY ──▶ RESPONSE 400 "Nama kategori harus diisi"
   │
   └─ VALID ──▶ kategoriModel.create({nama_kategori: "..."})
               │
               ▼
          INSERT INTO kategori (nama_kategori) VALUES ("...")
               │
               ▼
          RESPONSE 201 {data: {id: x, nama: "..."}}
```

### PUT /api/kategori/:id (Update)
```
REQUEST (id=1, {nama_kategori: "Baru"})
   │
   ▼
Validate ID (numeric?)
   │
   ├─ NO ──▶ RESPONSE 400 "ID tidak valid"
   │
   └─ YES ──▶ Validate nama_kategori (not empty?)
              │
              ├─ EMPTY ──▶ RESPONSE 400 "Nama kategori harus diisi"
              │
              └─ VALID ──▶ Check kategori exists
                          │
                          ├─ NOT FOUND ──▶ RESPONSE 404 "Kategori tidak ditemukan"
                          │
                          └─ EXISTS ──▶ kategoriModel.update(1, {...})
                                       │
                                       ▼
                                  UPDATE kategori SET ... WHERE id=1
                                       │
                                       ▼
                                  RESPONSE 200 {data: {id: 1, nama: "Baru"}}
```

### DELETE /api/kategori/:id (Delete)
```
REQUEST (id=1)
   │
   ▼
Validate ID (numeric?)
   │
   ├─ NO ──▶ RESPONSE 400 "ID tidak valid"
   │
   └─ YES ──▶ Check kategori exists
              │
              ├─ NOT FOUND ──▶ RESPONSE 404 "Kategori tidak ditemukan"
              │
              └─ EXISTS ──▶ kategoriModel.delete(1)
                           │
                           ▼
                      DELETE FROM kategori WHERE id=1
                           │
                           ▼
                      RESPONSE 200 {data: {id: 1}}
```

---

## Response Status Codes

### Success Responses (2xx)
```
┌────────────────────────────────────────────┐
│ 200 OK                                     │
├────────────────────────────────────────────┤
│ • GET all, GET by id berhasil              │
│ • PUT update berhasil                      │
│ • DELETE delete berhasil                   │
└────────────────────────────────────────────┘

┌────────────────────────────────────────────┐
│ 201 Created                                │
├────────────────────────────────────────────┤
│ • POST create kategori berhasil            │
│ • Return data kategori baru dengan ID      │
└────────────────────────────────────────────┘
```

### Client Error Responses (4xx)
```
┌────────────────────────────────────────────┐
│ 400 Bad Request                            │
├────────────────────────────────────────────┤
│ • ID tidak valid (tidak numeric)           │
│ • nama_kategori kosong                     │
│ • Format request salah                     │
└────────────────────────────────────────────┘

┌────────────────────────────────────────────┐
│ 404 Not Found                              │
├────────────────────────────────────────────┤
│ • Kategori dengan ID tidak ditemukan       │
│ • Endpoint tidak ada                       │
└────────────────────────────────────────────┘
```

### Server Error Responses (5xx)
```
┌────────────────────────────────────────────┐
│ 500 Internal Server Error                  │
├────────────────────────────────────────────┤
│ • Database connection error                │
│ • SQL query error                          │
│ • Unexpected server error                  │
└────────────────────────────────────────────┘
```

---

## Data Flow dalam Postman

### Step 1: Prepare Request
```
┌─ Method ─────── GET / POST / PUT / DELETE
├─ URL ────────── http://localhost:3000/api/kategori
├─ Headers ────── Content-Type: application/json
├─ Params ─────── id (jika ada)
└─ Body ──────── {nama_kategori: "..."} (jika POST/PUT)
```

### Step 2: Send
```
Click "Send" Button
         │
         ▼
Request dikirim ke Server
```

### Step 3: Receive & Display
```
Response Status:     200 (hijau) / 400 (merah) / 404 (kuning)
Response Headers:    Content-Type: application/json
Response Body:       JSON formatted dan pretty-printed
Response Time:       Milliseconds
```

---

## File Structure Integration

```
projeksatu - Copy/
│
├── app.js
│   └── require('/routes/api/kategori') ←─ API Routes
│
├── routes/
│   ├── kategori.js (Web Routes - dengan session)
│   └── api/
│       └── kategori.js ✨ NEW
│           └── Menggunakan model_kategori.getAll(), create(), etc
│
├── model/
│   └── model_kategori.js
│       └── Berisi semua database queries
│
└── config/
    └── database.js
        └── MySQL Connection
```

---

## Testing Sequence Recommendation

### 1️⃣ First Time Setup
```
GET /api/kategori
→ Lihat semua kategori yang ada
→ Catat ID-nya untuk testing
```

### 2️⃣ Create Test
```
POST /api/kategori
Body: {nama_kategori: "Test Category"}
→ Catat ID baru yang dikembalikan
```

### 3️⃣ Get by ID Test
```
GET /api/kategori/{ID_DARI_STEP_2}
→ Verifikasi kategori yang baru dibuat
```

### 4️⃣ Update Test
```
PUT /api/kategori/{ID_DARI_STEP_2}
Body: {nama_kategori: "Updated Name"}
→ Verifikasi data berubah
```

### 5️⃣ Delete Test
```
DELETE /api/kategori/{ID_DARI_STEP_2}
→ Pastikan kategori dihapus
```

### 6️⃣ Verify Deletion
```
GET /api/kategori/{ID_DARI_STEP_2}
→ Harus return 404 "Kategori tidak ditemukan"
```

---

**Diagram ini menunjukkan alur lengkap dari Postman hingga Database dan kembali** 📊
