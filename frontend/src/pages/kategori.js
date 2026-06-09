import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export const Kategori = () => {
    const [kategori, setKategori] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('http://localhost:8000/api/kategori');
                const result = await response.json();
                if (result.success) {
                    setKategori(result.data);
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

    return (
        <div className="container">
            <div className="animate-in" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '700', letterSpacing: '-1px' }}>Categories</h1>
                <Link to="/kategori/tambah" className="btn-premium btn-primary">
                    + Create New
                </Link>
            </div>

            <div className="glass-card animate-in" style={{ animationDelay: '0.1s' }}>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th style={{ width: '100px', textAlign: 'center' }}>Rank</th>
                                <th>Category Name</th>
                                <th style={{ width: '220px', textAlign: 'center' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {kategori.length > 0 ? (
                                kategori.map((item, index) => (
                                    <tr key={item.id_kategori}>
                                        <td style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)' }}>#{index + 1}</td>
                                        <td style={{ fontWeight: '500', fontSize: '1.1rem' }}>{item.nama_kategori}</td>
                                        <td style={{ textAlign: 'center' }}>
                                            <button className="btn-premium" style={{ background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', marginRight: '0.75rem', padding: '0.5rem 1rem' }}>Edit</button>
                                            <button className="btn-premium" style={{ background: 'rgba(244, 63, 94, 0.1)', color: '#f43f5e', border: '1px solid rgba(244, 63, 94, 0.2)', padding: '0.5rem 1rem' }}>Delete</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3" style={{ textAlign: 'center', padding: '5rem', color: 'rgba(255,255,255,0.3)' }}>
                                        No categories found in the repository.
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
