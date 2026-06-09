import { Link } from "react-router-dom";
export const Home = () => {
    return (
        <div className="container">
            <div className="glass-card animate-in" style={{ textAlign: 'center', padding: '6rem 2rem', marginBottom: '4rem' }}>
                <h1 className="gradient-text" style={{ fontSize: '4.5rem', marginBottom: '1.5rem', fontWeight: '700' }}>
                    Modern Inventory System
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.6)', maxWidth: '700px', margin: '0 auto 3rem', lineHeight: '1.8' }}>
                    Elevate your business operations with our state-of-the-art dashboard. 
                    Manage categories, products, and insights with unparalleled elegance.
                </p>
                <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
                    <Link to="/produk" className="btn-premium btn-primary" style={{ padding: '1rem 2.5rem' }}>Explore Products</Link>
                    <Link to="/kategori" className="btn-premium" style={{ background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }}>Manage Categories</Link>
                </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
                <div className="glass-card animate-in" style={{ animationDelay: '0.2s' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Smart Analytics</h3>
                    <p style={{ color: 'rgba(255,255,255,0.5)', lineHeight: '1.6' }}>
                        Leverage real-time data to make informed decisions and grow your business faster than ever.
                    </p>
                </div>
                <div className="glass-card animate-in" style={{ animationDelay: '0.4s' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Seamless Integration</h3>
                    <p style={{ color: 'rgba(255,255,255,0.5)', lineHeight: '1.6' }}>
                        Our platform integrates perfectly with your existing workflow, ensuring zero downtime and maximum efficiency.
                    </p>
                </div>
            </div>
        </div>
    );
}