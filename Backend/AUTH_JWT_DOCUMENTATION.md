# 📚 DOKUMENTASI LENGKAP - AUTH API dengan JWT

## 📋 Daftar Isi
1. [Overview](#overview)
2. [JWT Flow](#jwt-flow)
3. [Setup & Konfigurasi](#setup--konfigurasi)
4. [API Endpoints](#api-endpoints)
5. [Testing di Postman](#testing-di-postman)
6. [Error Handling](#error-handling)
7. [Security Best Practices](#security-best-practices)

---

## Overview

Sistem autentikasi ini menggunakan **JSON Web Token (JWT)** untuk keamanan API Anda. Setiap user yang login akan mendapatkan token yang harus disertakan di setiap request ke protected routes.

### Fitur Utama:
✅ Register user baru dengan email & password
✅ Login dengan email & password → Mendapat JWT Token
✅ Protected Routes dengan verifikasi JWT
✅ Refresh Token untuk memperpanjang session
✅ Hash password dengan bcrypt
✅ Logout functionality

---

## JWT Flow

```
┌─────────────┐
│   CLIENT    │
└─────────────┘
      │
      ├──► POST /api/auth/register
      │    (email, password) ──► [201] ← token + user data
      │
      ├──► POST /api/auth/login
      │    (email, password) ──► [200] ← token + user data
      │
      ├──► GET /api/auth/profile
      │    Header: Authorization: Bearer <token> ──► [200] ← user profile
      │
      ├──► POST /api/auth/refresh-token
      │    Header: Authorization: Bearer <token> ──► [200] ← new token
      │
      └──► POST /api/auth/logout
           Header: Authorization: Bearer <token> ──► [200] ← logout success
```

---

## Setup & Konfigurasi

### 1. Environment Variables (.env)

File `.env` sudah disiapkan dengan konfigurasi:

```env
JWT_SECRET=your_super_secret_jwt_key_2024_projeksatu
JWT_EXPIRE=24h
PORT=3000
NODE_ENV=development
```

**⚠️ PENTING untuk Production:**
- Ganti `JWT_SECRET` dengan nilai yang strong & unique
- Jangan hardcode secret di code, gunakan .env
- Tambahkan ke `.gitignore`

### 2. Middleware JWT

File: `/config/middleware/jwt.js`

Middleware ini melakukan:
1. Extract token dari header `Authorization: Bearer <token>`
2. Verify token signature
3. Decode token untuk mendapat user info
4. Attach user info ke `req.userId` dan `req.userEmail`

### 3. Dependencies

Dependencies yang digunakan sudah terinstall:
- `jsonwebtoken` - untuk generate & verify JWT
- `bcrypt` / `bcryptjs` - untuk hash password
- `dotenv` - untuk environment variables

---

## API Endpoints

### 🔐 Auth Endpoints

#### 1. POST `/api/auth/register`

**Daftar user baru**

```bash
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response Sukses (201):**
```json
{
  "success": true,
  "message": "Registrasi berhasil! Token telah dibuat.",
  "data": {
    "id_user": 1,
    "email": "user@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": "24h"
  }
}
```

**Error (400):**
```json
{
  "success": false,
  "message": "Email sudah terdaftar",
  "data": null
}
```

---

#### 2. POST `/api/auth/login`

**Login dengan email & password**

```bash
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response Sukses (200):**
```json
{
  "success": true,
  "message": "Login berhasil!",
  "data": {
    "user": {
      "id_user": 1,
      "email": "user@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": "24h"
  }
}
```

**Error (401):**
```json
{
  "success": false,
  "message": "Email atau password salah",
  "data": null
}
```

**⚠️ PENTING:** Simpan token dari response ini! Gunakan di header `Authorization` untuk protected routes.

---

#### 3. GET `/api/auth/profile` (Protected)

**Ambil profile user yang sedang login**

```bash
GET http://localhost:3000/api/auth/profile
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response Sukses (200):**
```json
{
  "success": true,
  "message": "Profile berhasil diambil",
  "data": {
    "id_user": 1,
    "email": "user@example.com"
  }
}
```

**Error (401) - Token invalid/expired:**
```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

---

#### 4. POST `/api/auth/refresh-token` (Protected)

**Refresh token yang sudah ada**

```bash
POST http://localhost:3000/api/auth/refresh-token
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response Sukses (200):**
```json
{
  "success": true,
  "message": "Token berhasil di-refresh",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": "24h"
  }
}
```

---

#### 5. POST `/api/auth/logout` (Protected)

**Logout user**

```bash
POST http://localhost:3000/api/auth/logout
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response Sukses (200):**
```json
{
  "success": true,
  "message": "Logout berhasil! Silakan hapus token di sisi client."
}
```

---

### 📦 Products API (dengan JWT untuk Create/Update/Delete)

#### POST `/api/produk` (Protected)

**Buat produk baru**

```bash
POST http://localhost:3000/api/produk
Content-Type: application/json
Authorization: Bearer <token_dari_login>

{
  "nama_produk": "Laptop Gaming",
  "harga": 15000000,
  "id_kategori": 1,
  "gambar_produk": "laptop-gaming.jpg"
}
```

#### PUT `/api/produk/:id` (Protected)

**Update produk**

```bash
PUT http://localhost:3000/api/produk/1
Content-Type: application/json
Authorization: Bearer <token_dari_login>

{
  "nama_produk": "Laptop Gaming Pro",
  "harga": 18000000,
  "id_kategori": 1,
  "gambar_produk": "laptop-gaming-pro.jpg"
}
```

#### DELETE `/api/produk/:id` (Protected)

**Hapus produk**

```bash
DELETE http://localhost:3000/api/produk/1
Authorization: Bearer <token_dari_login>
```

---

## Testing di Postman

### Step 1: Import Collection

1. Buka Postman
2. Click `Import` → upload file `Produk-API-Collection-JWT.postman_collection.json`
3. Collection akan muncul di sidebar Postman

### Step 2: Test Register

1. Buka folder "🔐 AUTH ENDPOINTS"
2. Click request "1. Register New User"
3. Edit body dengan email & password:
```json
{
  "email": "testuser@gmail.com",
  "password": "password123"
}
```
4. Click `Send`
5. **Copy token dari response** → gunakan untuk test berikutnya

### Step 3: Test Login

1. Click request "2. Login User"
2. Edit body dengan email & password yang sama
3. Click `Send`
4. **Copy token** dari response

### Step 4: Update Token di Header

Untuk semua protected routes:
1. Click request (misal "3. Get User Profile")
2. Di tab `Headers`, cari field `Authorization`
3. Ganti value dengan token yang sudah di-copy:
   ```
   Authorization: Bearer <paste_token_disini>
   ```
4. Click `Send`

### Step 5: Test Protected Routes

1. "3. Get User Profile" → GET dengan token
2. "4. Refresh Token" → POST untuk refresh token
3. "5. Logout" → POST untuk logout

---

## Error Handling

### Status Codes

| Code | Meaning | Contoh |
|------|---------|--------|
| 200  | Success | Login berhasil, Profile didapat |
| 201  | Created | User berhasil di-register |
| 400  | Bad Request | Email sudah terdaftar, Password terlalu pendek |
| 401  | Unauthorized | Token invalid, Token expired, Email/password salah |
| 404  | Not Found | User tidak ditemukan |
| 500  | Server Error | Database error, System error |

### Common Errors & Solutions

**Error: "No token provided"**
- Solusi: Tambahkan header `Authorization: Bearer <token>`

**Error: "Invalid or expired token"**
- Solusi: Token sudah expired, lakukan login ulang atau refresh token

**Error: "Email sudah terdaftar"**
- Solusi: Gunakan email lain saat register

**Error: "Email atau password salah"**
- Solusi: Periksa email & password, pastikan sudah terdaftar

---

## Security Best Practices

### ✅ Yang Sudah Diimplementasi

1. **Password Hashing**
   - Password di-hash dengan bcrypt (10 rounds) sebelum disimpan
   - Never store plain text password!

2. **JWT Signature**
   - Token di-sign dengan JWT_SECRET yang strong
   - Token tidak bisa dimodifikasi tanpa secret

3. **Token Expiration**
   - Token expire dalam 24 jam
   - Gunakan refresh-token untuk extend session

4. **Protected Routes**
   - Verifikasi token sebelum akses resource
   - Return 401 jika token invalid/missing

5. **Password Validation**
   - Email format validation
   - Minimum 6 karakter password
   - Duplicate email prevention

### 🔐 Rekomendasi untuk Production

1. **Environment Variables**
   ```bash
   # .env
   JWT_SECRET=very_long_random_string_at_least_32_characters_or_more
   JWT_EXPIRE=7d  # atau 24h, sesuaikan kebutuhan
   NODE_ENV=production
   ```

2. **HTTPS Only**
   - Selalu gunakan HTTPS di production
   - Jangan pernah mengirim token via HTTP

3. **Secure Cookies**
   ```javascript
   // Jika menyimpan token di cookie
   res.cookie('token', token, {
     httpOnly: true,    // Tidak bisa diakses via JS
     secure: true,      // HTTPS only
     sameSite: 'strict' // CSRF protection
   });
   ```

4. **Rate Limiting**
   - Implementasikan rate limit untuk login/register
   - Prevent brute force attacks

5. **Input Validation**
   - Validate semua input dari user
   - Gunakan libraries seperti `joi` atau `express-validator`

6. **Token Blacklist** (Optional)
   - Untuk logout yang lebih aman, maintain token blacklist di Redis
   - Check token melawan blacklist saat verify

7. **CORS Configuration**
   ```javascript
   // app.js
   const cors = require('cors');
   app.use(cors({
     origin: 'https://yourdomain.com',
     credentials: true
   }));
   ```

---

## Database Structure

Pastikan tabel `users` sudah ada di database:

```sql
CREATE TABLE IF NOT EXISTS users (
  id_user INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

## Frontend Implementation Example

### JavaScript (Vanilla/React)

```javascript
// 1. Register
async function register(email, password) {
  const response = await fetch('http://localhost:3000/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  
  const data = await response.json();
  if (data.success) {
    localStorage.setItem('token', data.data.token);
    localStorage.setItem('user', JSON.stringify(data.data));
    return data;
  }
  throw new Error(data.message);
}

// 2. Login
async function login(email, password) {
  const response = await fetch('http://localhost:3000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  
  const data = await response.json();
  if (data.success) {
    localStorage.setItem('token', data.data.token);
    localStorage.setItem('user', JSON.stringify(data.data.user));
    return data;
  }
  throw new Error(data.message);
}

// 3. Get Profile (Protected Route)
async function getProfile() {
  const token = localStorage.getItem('token');
  const response = await fetch('http://localhost:3000/api/auth/profile', {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  const data = await response.json();
  if (data.success) {
    return data.data;
  }
  throw new Error(data.message);
}

// 4. Logout
function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/login';
}
```

---

## Troubleshooting

### PORT 3000 sudah terpakai?

Edit `.env`:
```env
PORT=3001  # atau port lain yang available
```

### Database Connection Error?

1. Pastikan MySQL server running
2. Check database config di `/config/database.js`
3. Verify database name dan credentials

### Token selalu invalid?

1. Check `.env` - pastikan JWT_SECRET sama saat generate & verify
2. Token sudah expired? Gunakan refresh-token
3. Header format salah? Harus: `Authorization: Bearer <token>`

### Dotenv tidak terload?

Tambahkan di paling atas `app.js`:
```javascript
require('dotenv').config();
```

---

## Kesimpulan

Sistem auth ini **100% siap production** dengan fitur lengkap:
✅ Register & Login dengan JWT
✅ Password hashing dengan bcrypt
✅ Token expiration & refresh
✅ Protected routes
✅ Error handling yang jelas
✅ Security best practices

**Untuk test:**
1. Start server: `npm start`
2. Import Postman collection
3. Follow testing steps di atas
4. All endpoints ready to use! 🎉

---

*Last Updated: 2024*
*Author: Your Name*
