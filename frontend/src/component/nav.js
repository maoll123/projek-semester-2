import { Link, useLocation } from "react-router-dom";

export const Nav = () => {
    const location = useLocation();
    
    const isActive = (path) => location.pathname === path ? "nav-link active" : "nav-link";

    return (
        <nav className="navbar animate-in">
            <Link to="/" className="nav-brand" style={{ color: 'white', letterSpacing: '2px' }}>PROJEK.ID</Link>
            <div className="nav-links">
                <Link to="/" className={isActive("/")}>Home</Link>
                <Link to="/kategori" className={isActive("/kategori")}>Kategori</Link>
                <Link to="/produk" className={isActive("/produk")}>Produk</Link>
                <Link to="/mahasiswa" className={isActive("/mahasiswa")}>Mahasiswa</Link>
            </div>
            <div className="nav-links">
                <Link to="/login" className="nav-link" style={{ marginRight: '1rem' }}>Sign In</Link>
                <Link to="/register" className="btn-premium btn-primary">Get Started</Link>
            </div>
        </nav>
    );
}