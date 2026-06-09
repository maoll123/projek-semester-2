import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export const Produk = () => {
    const [produk, setProduk] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('http://localhost:8000/api/produk');
                const result = await response.json();
                if (result.success) {
                    setProduk(result.data);
                } else {
                    setError(result.message);
                }
            } catch (err) {
                setError('Gagal mengambil data dari server');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return <div style={{ padding: '20px' }}>Loading...</div>;
    if (error) return <div style={{ padding: '20px', color: 'red' }}>Error: {error}</div>;

    const formatHarga = (harga) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR'
        }).format(harga);
    };

    return (
        <div className="container">
            <div className="animate-in" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '700', letterSpacing: '-1px' }}>Inventory</h1>
                <Link to="/produk/tambah" className="btn-premium btn-primary">
                    + Add Product
                </Link>
            </div>

            <div className="glass-card animate-in" style={{ animationDelay: '0.1s' }}>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th style={{ width: '60px', textAlign: 'center' }}>#</th>
                                <th style={{ width: '120px', textAlign: 'center' }}>Preview</th>
                                <th>Product Details</th>
                                <th style={{ width: '180px' }}>Price</th>
                                <th>Category</th>
                                <th style={{ width: '220px', textAlign: 'center' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {produk.length > 0 ? (
                                produk.map((item, index) => (
                                    <tr key={item.id_produk}>
                                        <td style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)' }}>{index + 1}</td>
                                        <td style={{ textAlign: 'center' }}>
                                            {item.gambar_produk ? (
                                                <img 
                                                    src={`http://localhost:8000/images/${item.gambar_produk}`} 
                                                    alt={item.nama_produk} 
                                                    style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}
                                                />
                                            ) : (
                                                <div style={{ width: '60px', height: '60px', background: 'rgba(255,255,255,0.05)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', color: 'rgba(255,255,255,0.2)' }}>N/A</div>
                                            )}
                                        </td>
                                        <td>
                                            <div style={{ fontWeight: '600', fontSize: '1.1rem' }}>{item.nama_produk}</div>
                                            <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>SKU-{item.id_produk}000</div>
                                        </td>
                                        <td style={{ color: '#818cf8', fontWeight: '700', fontSize: '1.1rem' }}>{formatHarga(item.harga)}</td>
                                        <td>
                                            <span style={{ padding: '0.4rem 0.8rem', background: 'rgba(99, 102, 241, 0.1)', color: '#818cf8', borderRadius: '8px', fontSize: '0.85rem', fontWeight: '600', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                                                {item.nama_kategori || 'General'}
                                            </span>
                                        </td>
                                        <td style={{ textAlign: 'center' }}>
                                            <button className="btn-premium" style={{ background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', marginRight: '0.75rem', padding: '0.5rem 1rem' }}>Edit</button>
                                            <button className="btn-premium" style={{ background: 'rgba(244, 63, 94, 0.1)', color: '#f43f5e', border: '1px solid rgba(244, 63, 94, 0.2)', padding: '0.5rem 1rem' }}>Delete</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', padding: '5rem', color: 'rgba(255,255,255,0.3)' }}>
                                        No items available in the inventory.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}