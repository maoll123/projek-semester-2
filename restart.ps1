# Kill all node processes
Write-Host "Menghentikan semua proses Node.js..."
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue

# Wait 3 seconds
Write-Host "Menunggu 3 detik..."
Start-Sleep -Seconds 3

# Check if port is free
Write-Host "Mengecek port 2045..."
$port = netstat -ano | Select-String ":2045"
if ($port) {
    Write-Host "Port masih terpakai! Coba kill PID secara manual jika perlu."
} else {
    Write-Host "Port 2045 sudah bebas!"
}

# Start nodemon
Write-Host "Memulai nodemon..."
nodemon
