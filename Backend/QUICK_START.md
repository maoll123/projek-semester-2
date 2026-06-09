# 🚀 QUICK START GUIDE - JWT Authentication

## 📝 Ringkasan Perubahan

Sistem autentikasi JWT telah berhasil diimplementasikan pada project Anda. Berikut adalah file-file yang telah dibuat/dimodifikasi:

### ✅ File yang Dimodifikasi:
1. **`app.js`** - Menambahkan auth routes
2. **`.env`** - Update JWT_SECRET dan PORT
3. **`config/middleware/jwt.js`** - Fix bug JWT middleware

### ✅ File yang Dibuat:
1. **`routes/api/auth.js`** - API endpoints (Register, Login, Profile, dll)
2. **`routes/auth/index.js`** - Web routes dengan session & JWT
3. **`Produk-API-Collection-JWT.postman_collection.json`** - Postman collection lengkap
4. **`AUTH_JWT_DOCUMENTATION.md`** - Dokumentasi lengkap

---

## 🎯 Quick Start (5 Menit)

### Step 1: Pastikan Dependencies Terinstall

```bash
npm install
```

Packages yang dibutuhkan (sudah ada):
- express
- jsonwebtoken
- bcrypt / bcryptjs
- dotenv
- express-session
- express-flash

### Step 2: Start Server

```bash
npm start
```

Output yang diharapkan:
```
✓ Connection success
Server running on port 3000
```

### Step 3: Test dengan Postman

1. **Download/Import Postman Collection**
   - File: `Produk-API-Collection-JWT.postman_collection.json`
   - Import ke Postman

2. **Test Register** (Buat user baru)
   ```
   POST http://localhost:3000/api/auth/register
   {
     "email": "test@gmail.com",
     "password": "password123"
   }
   ```
   Response akan berisi **token** ← Copy token ini!

3. **Test Login**
   ```
   POST http://localhost:3000/api/auth/login
   {
     "email": "test@gmail.com",
     "password": "password123"
   }
   ```
   Response berisi token ← Gunakan untuk protected routes

4. **Test Protected Route** (Get Profile)
   ```
   GET http://localhost:3000/api/auth/profile
   Header: Authorization: Bearer <paste_token_disini>
   ```

### Step 4: Selesai! ✅

Semua endpoints siap digunakan.

---

## 📚 API Endpoints Summary

### 🔐 Auth Routes (Public)
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | `/api/auth/register` | Daftar user baru → Return token |
| POST | `/api/auth/login` | Login → Return token |

### 🔒 Auth Routes (Protected - Perlu Token)
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/auth/profile` | Ambil profile user |
| POST | `/api/auth/refresh-token` | Refresh token |
| POST | `/api/auth/logout` | Logout |

### 📦 Products Routes (Protected untuk POST/PUT/DELETE)
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/produk` | Ambil semua produk |
| GET | `/api/produk/:id` | Ambil produk by ID |
| POST | `/api/produk` | 🔒 Buat produk baru |
| PUT | `/api/produk/:id` | 🔒 Update produk |
| DELETE | `/api/produk/:id` | 🔒 Hapus produk |

---

## 🔑 Cara Menggunakan Token

### Saat Login/Register
```json
{
  "success": true,
  "message": "Login berhasil!",
  "data": {
    "user": { ... },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": "24h"
  }
}
```

### Untuk Protected Routes
Di header request tambahkan:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Contoh Postman
```
GET /api/auth/profile
Headers:
  Authorization: Bearer <paste_token_disini>
```

---

## 🧪 Test All Endpoints (Order)

### 1️⃣ Register (Buat akun baru)
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@gmail.com","password":"password123"}'
```
✅ Expected: Status 201 + token

### 2️⃣ Login (Login dengan akun)
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@gmail.com","password":"password123"}'
```
✅ Expected: Status 200 + token

### 3️⃣ Get Profile (Dengan token)
```bash
curl -X GET http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer <token_dari_login>"
```
✅ Expected: Status 200 + profile data

### 4️⃣ Logout (Dengan token)
```bash
curl -X POST http://localhost:3000/api/auth/logout \
  -H "Authorization: Bearer <token_dari_login>"
```
✅ Expected: Status 200 + logout message

---

## ⚙️ Konfigurasi (.env)

File `.env` di root project:

```env
# JWT Config
JWT_SECRET=your_super_secret_jwt_key_2024_projeksatu
JWT_EXPIRE=24h

# Server Config
PORT=3000
NODE_ENV=development

# Database sudah terkonfigurasi di config/database.js
```

**Untuk Production:**
- Ganti `JWT_SECRET` dengan nilai yang strong & random
- Set `NODE_ENV=production`
- Gunakan database credentials dari environment variables

---

## 📋 Database Structure

Tabel `users` harus sudah ada di database `db_pemograman_web`:

```sql
CREATE TABLE IF NOT EXISTS users (
  id_user INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

Jalankan query ini di MySQL jika belum ada:
1. Buka phpMyAdmin
2. Select database `db_pemograman_web`
3. Paste query di tab SQL
4. Execute

---

## 🐛 Troubleshooting

### ❌ Error: "Cannot find module dotenv"
**Solusi:** Install dotenv
```bash
npm install dotenv
```

### ❌ Error: "connect ECONNREFUSED"
**Solusi:** MySQL server tidak running
1. Start MySQL service di Services (Windows)
2. Atau jalankan di Terminal: `mysql -u root`

### ❌ Error: "JWT_SECRET not defined"
**Solusi:** Pastikan `.env` file ada dan JWT_SECRET sudah set

### ❌ Error: "Invalid token" saat test protected route
**Solusi:** 
1. Copy token dari login response dengan benar
2. Format header: `Authorization: Bearer <token>` (ada spasi)
3. Jangan ada quote di token

### ❌ Token expired
**Solusi:** Login ulang atau gunakan refresh-token endpoint

---

## 📖 Dokumentasi Lengkap

Untuk dokumentasi detail, baca file:
**`AUTH_JWT_DOCUMENTATION.md`**

Di sana ada:
- JWT Flow diagram
- Semua endpoint dengan contoh
- Error handling
- Security best practices
- Frontend implementation examples
- Troubleshooting lengkap

---

## 🎯 Project Structure Sekarang

```
projeksatu/
├── app.js                          ✅ Updated with auth routes
├── .env                            ✅ JWT_SECRET configured
├── package.json
├── config/
│   ├── database.js
│   └── middleware/
│       └── jwt.js                 ✅ FIXED - bugs resolved
├── routes/
│   ├── auth/
│   │   ├── index.js              ✅ NEW - Web auth routes
│   │   ├── login.js
│   │   └── register.js
│   ├── api/
│   │   ├── auth.js               ✅ NEW - API auth routes (JWT)
│   │   ├── users.js
│   │   ├── produk.js
│   │   ├── kategori.js
│   │   └── mahasiswa.js
│   └── ...other routes
├── model/
│   ├── model_users.js            ✅ Already has needed methods
│   └── ...
├── views/
│   ├── auth/
│   │   ├── login.ejs
│   │   └── register.ejs
│   └── ...
└── AUTH_JWT_DOCUMENTATION.md      ✅ NEW - Full documentation
```

---

## ✨ Features Summary

✅ **Register** - Daftar dengan email & password
✅ **Login** - Login dapatkan JWT token
✅ **JWT Token** - Autentikasi berbasis token
✅ **Protected Routes** - Routes yang perlu token
✅ **Token Refresh** - Perpanjang token
✅ **Logout** - Logout functionality
✅ **Password Hashing** - Aman dengan bcrypt
✅ **Error Handling** - Response yang jelas
✅ **Documentation** - Lengkap dengan examples
✅ **Postman Collection** - Siap untuk testing

---

## 🎓 Next Steps

1. **Test semua endpoints** dengan Postman collection
2. **Implementasikan di frontend** (login form, profile page, dll)
3. **Setup protected routes** di frontend (redirect ke login jika no token)
4. **Implementasikan token refresh** sebelum token expired
5. **Add more features** (password reset, 2FA, dll)

---

## 📞 Support

Jika ada masalah:
1. Check error message
2. Lihat troubleshooting section di atas
3. Lihat `AUTH_JWT_DOCUMENTATION.md` untuk penjelasan detail
4. Check `/routes/api/auth.js` dan `/config/middleware/jwt.js` untuk kode

---

## 🎉 Selesai!

Project Anda sekarang punya sistem autentikasi JWT yang **production-ready**!

Happy coding! 🚀

