import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export const ProdukTambah = () => {
    const [namaProduk, setNamaProduk] = useState('');
    const [harga, setHarga] = useState('');
    const [idKategori, setIdKategori] = useState('');
    const [gambarProduk, setGambarProduk] = useState('');
    const [kategori, setKategori] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchKategori = async () => {
            try {
                const response = await fetch('http://localhost:8000/api/kategori');
                const result = await response.json();
                if (result.success) {
                    setKategori(result.data);
                    if (result.data.length > 0) {
                        setIdKategori(result.data[0].id_kategori.toString());
                    }
                } else {
                    setError(result.message || 'Gagal memuat kategori');
                }
            } catch (err) {
                setError('Gagal memuat kategori dari server');
            } finally {
                setLoading(false);
            }
        };

        fetchKategori();
    }, []);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError(null);
        setSuccess(null);

        if (!namaProduk.trim()) {
            setError('Nama produk harus diisi.');
            return;
        }

        if (!harga || Number(harga) <= 0) {
            setError('Harga produk harus lebih besar dari 0.');
            return;
        }

        if (!idKategori) {
            setError('Silakan pilih kategori.');
            return;
        }

        setSubmitting(true);

        try {
            const response = await fetch('http://localhost:8000/api/produk', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    nama_produk: namaProduk,
                    harga: Number(harga),
                    id_kategori: Number(idKategori),
                    gambar_produk: gambarProduk.trim() || null
                })
            });

            const result = await response.json();
            if (response.ok && result.success) {
                setSuccess('Produk berhasil ditambahkan. Mengarahkan ke daftar produk...');
                setTimeout(() => {
                    navigate('/produk');
                }, 900);
            } else {
                setError(result.message || 'Gagal menambahkan produk.');
            }
        } catch (err) {
            setError('Terjadi masalah saat terhubung ke server.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div style={{ padding: '20px' }}>Loading kategori...</div>;

    return (
        <div className="container" style={{ maxWidth: '760px' }}>
            <div className="animate-in" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: '700', letterSpacing: '-1px' }}>Tambah Produk</h1>
                    <p style={{ color: 'rgba(255,255,255,0.65)', marginTop: '0.5rem' }}>Lengkapi informasi produk dan simpan ke inventaris.</p>
                </div>
                <Link to="/produk" className="btn-premium btn-secondary" style={{ padding: '0.8rem 1.2rem' }}>
                    Kembali
                </Link>
            </div>

            <div className="glass-card animate-in" style={{ animationDelay: '0.1s', padding: '2rem' }}>
                {error && (
                    <div style={{ marginBottom: '1.25rem', color: '#f87171', background: 'rgba(248, 113, 113, 0.12)', border: '1px solid rgba(248, 113, 113, 0.25)', borderRadius: '14px', padding: '1rem' }}>
                        {error}
                    </div>
                )}
                {success && (
                    <div style={{ marginBottom: '1.25rem', color: '#22c55e', background: 'rgba(34, 197, 94, 0.12)', border: '1px solid rgba(34, 197, 94, 0.25)', borderRadius: '14px', padding: '1rem' }}>
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1.25rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Nama Produk</label>
                        <input
                            type="text"
                            value={namaProduk}
                            onChange={(e) => setNamaProduk(e.target.value)}
                            placeholder="Contoh: Sepatu Olahraga"
                            style={{ width: '100%', padding: '1rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                        />
                    </div>

                    <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr', marginBottom: '1.25rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Harga</label>
                            <input
                                type="number"
                                value={harga}
                                onChange={(e) => setHarga(e.target.value)}
                                placeholder="150000"
                                min="0"
                                style={{ width: '100%', padding: '1rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Kategori</label>
                            <select
                                value={idKategori}
                                onChange={(e) => setIdKategori(e.target.value)}
                                style={{ width: '100%', padding: '1rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                            >
                                <option value="" disabled>Pilih kategori</option>
                                {kategori.map((item) => (
                                    <option key={item.id_kategori} value={item.id_kategori}>{item.nama_kategori}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div style={{ marginBottom: '1.25rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Nama file gambar (opsional)</label>
                        <input
                            type="text"
                            value={gambarProduk}
                            onChange={(e) => setGambarProduk(e.target.value)}
                            placeholder="contoh: produk.jpg"
                            style={{ width: '100%', padding: '1rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                        />
                        <p style={{ marginTop: '0.5rem', color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem' }}>
                            Masukkan nama file gambar jika sudah tersedia di backend. Jika belum, biarkan kosong dan tambahkan gambar nanti.
                        </p>
                    </div>

                    <button
                        type="submit"
                        className="btn-premium btn-primary"
                        disabled={submitting}
                        style={{ width: '100%', padding: '1rem', borderRadius: '14px', fontWeight: '700' }}
                    >
                        {submitting ? 'Menyimpan...' : 'Simpan Produk'}
                    </button>
                </form>
            </div>
        </div>
    );
};
