# 📋 USERS API - DETAILED DOCUMENTATION

## 🎯 Overview
API untuk mengelola pengguna dengan authentication. Password di-hash menggunakan bcrypt dan tidak pernah dikembalikan dalam response.

## 📊 Database Schema
```sql
CREATE TABLE users (
    id_user INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔐 Security Features
- **Password Hashing**: Menggunakan bcrypt dengan salt rounds 10
- **No Password Exposure**: Password tidak pernah dikembalikan dalam response
- **Email Validation**: Format email yang valid
- **Unique Email**: Email harus unik di seluruh sistem

## 🔗 API Endpoints

### 1️⃣ GET /api/users
**Mengambil semua pengguna (tanpa password)**

| Property | Value |
|----------|-------|
| Method | GET |
| URL | `http://localhost:3000/api/users` |
| Response Code | 200 (Success), 500 (Error) |

**Response Example:**
```json
{
  "success": true,
  "message": "Data pengguna berhasil diambil",
  "data": [
    {
      "id_user": 1,
      "email": "admin@example.com"
    },
    {
      "id_user": 2,
      "email": "user@example.com"
    }
  ],
  "total": 2
}
```

---

### 2️⃣ GET /api/users/:id
**Mengambil pengguna berdasarkan ID (tanpa password)**

| Property | Value |
|----------|-------|
| Method | GET |
| URL | `http://localhost:3000/api/users/1` |
| Parameter | `id` (required, number) |
| Response Code | 200 (Success), 400 (Bad ID), 404 (Not Found), 500 (Error) |

**Response Example:**
```json
{
  "success": true,
  "message": "Data pengguna berhasil diambil",
  "data": {
    "id_user": 1,
    "email": "admin@example.com"
  }
}
```

---

### 3️⃣ POST /api/users/register
**Mendaftarkan pengguna baru**

| Property | Value |
|----------|-------|
| Method | POST |
| URL | `http://localhost:3000/api/users/register` |
| Content-Type | application/json |
| Response Code | 201 (Created), 400 (Validation Error), 500 (Error) |

**Request Body:**
```json
{
  "email": "newuser@example.com",
  "password": "securepassword123"
}
```

**Required Fields:**
- `email` (string, valid email format, unique)
- `password` (string, min 6 characters)

**Response Example:**
```json
{
  "success": true,
  "message": "Pengguna berhasil didaftarkan",
  "data": {
    "id_user": 3,
    "email": "newuser@example.com"
  }
}
```

**Validation Errors:**
```json
// Email kosong
{
  "success": false,
  "message": "Email harus diisi",
  "data": null
}

// Email format invalid
{
  "success": false,
  "message": "Format email tidak valid",
  "data": null
}

// Password terlalu pendek
{
  "success": false,
  "message": "Password minimal 6 karakter",
  "data": null
}

// Email sudah terdaftar
{
  "success": false,
  "message": "Email sudah terdaftar",
  "data": null
}
```

---

### 4️⃣ POST /api/users/login
**Login pengguna**

| Property | Value |
|----------|-------|
| Method | POST |
| URL | `http://localhost:3000/api/users/login` |
| Content-Type | application/json |
| Response Code | 200 (Success), 401 (Invalid Credentials), 500 (Error) |

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Required Fields:**
- `email` (string, not empty)
- `password` (string, not empty)

**Response Example (Success):**
```json
{
  "success": true,
  "message": "Login berhasil",
  "data": {
    "user": {
      "id_user": 1,
      "email": "user@example.com"
    },
    "token": "login-successful"
  }
}
```

**Response Example (Failed):**
```json
{
  "success": false,
  "message": "Email atau password salah",
  "data": null
}
```

---

### 5️⃣ PUT /api/users/:id
**Mengupdate data pengguna**

| Property | Value |
|----------|-------|
| Method | PUT |
| URL | `http://localhost:3000/api/users/1` |
| Content-Type | application/json |
| Parameter | `id` (required, number) |
| Response Code | 200 (Success), 400 (Validation), 404 (Not Found), 500 (Error) |

**Request Body:**
```json
{
  "email": "updatedemail@example.com",
  "password": "newpassword123"
}
```

**Required Fields:**
- `email` (string, valid format, unique)

**Optional Fields:**
- `password` (string, min 6 chars, akan di-hash jika diisi)

**Response Example:**
```json
{
  "success": true,
  "message": "Pengguna berhasil diperbarui",
  "data": {
    "id_user": 1,
    "email": "updatedemail@example.com"
  }
}
```

**Validation Errors:**
```json
// Email sudah digunakan user lain
{
  "success": false,
  "message": "Email sudah digunakan pengguna lain",
  "data": null
}
```

---

### 6️⃣ DELETE /api/users/:id
**Menghapus pengguna**

| Property | Value |
|----------|-------|
| Method | DELETE |
| URL | `http://localhost:3000/api/users/1` |
| Parameter | `id` (required, number) |
| Response Code | 200 (Success), 400 (Bad ID), 404 (Not Found), 500 (Error) |

**Response Example:**
```json
{
  "success": true,
  "message": "Pengguna berhasil dihapus",
  "data": {
    "id_user": 1
  }
}
```

---

## 🧪 Testing Examples

### Registration & Login Flow:
```bash
# 1. Register user baru
POST /api/users/register
{
  "email": "test@example.com",
  "password": "testpass123"
}

# 2. Login dengan credentials yang benar
POST /api/users/login
{
  "email": "test@example.com",
  "password": "testpass123"
}

# 3. Login dengan password salah (harus error)
POST /api/users/login
{
  "email": "test@example.com",
  "password": "wrongpassword"
}

# 4. Register dengan email yang sama (harus error)
POST /api/users/register
{
  "email": "test@example.com",
  "password": "anotherpass123"
}
```

### Update User Flow:
```bash
# 1. Get user info
GET /api/users/1

# 2. Update email saja
PUT /api/users/1
{
  "email": "newemail@example.com"
}

# 3. Update email dan password
PUT /api/users/1
{
  "email": "finalemail@example.com",
  "password": "newsecurepass123"
}

# 4. Verify update
GET /api/users/1
```

---

## ⚠️ Important Security Notes

1. **Password Never Exposed**: Password hash tidak pernah dikembalikan dalam response
2. **Bcrypt Hashing**: Password di-hash dengan salt rounds 10
3. **Email Uniqueness**: Email harus unik di seluruh sistem
4. **Input Validation**: Email format dan password length validation
5. **SQL Injection Protection**: Menggunakan parameterized queries

---

## 🔐 Authentication Flow

### Registration Flow:
```
1. Validate email format
2. Check email uniqueness
3. Validate password length
4. Hash password with bcrypt
5. Insert user to database
6. Return user data (without password)
```

### Login Flow:
```
1. Validate input (email & password)
2. Find user by email
3. Compare password with bcrypt
4. Return user data + success token (without password)
```

### Update Flow:
```
1. Validate new email format & uniqueness
2. Hash new password if provided
3. Update user in database
4. Return updated user data (without password)
```

---

## 🔗 Related APIs
- **Web Routes**: `/users` - Web interface untuk authentication
- **Session Management**: Web routes menggunakan session untuk login state

---

## 📝 Postman Collection
Import file: `Users-API-Collection.postman_collection.json`

Collection berisi 6 request siap pakai:
- GET All Users
- GET User by ID
- POST Register
- POST Login
- PUT Update User
- DELETE User

---

## 🎯 Password Requirements
- **Minimum Length**: 6 characters
- **Storage**: Hashed with bcrypt (salt rounds: 10)
- **Never Returned**: Password tidak pernah ada di response
- **Update Optional**: Password bisa di-update atau tidak

---

## 📧 Email Requirements
- **Format**: Valid email format (name@domain.com)
- **Uniqueness**: Harus unik di seluruh sistem
- **Case Insensitive**: Disimpan lowercase
- **Trimmed**: Spasi di awal/akhir dihapus

---

**✅ Users API siap digunakan untuk production dengan security terbaik!**
