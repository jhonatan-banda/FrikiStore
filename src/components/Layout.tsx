import React from 'react';
import Header from './Header';
import { Link } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Header />
            <main className="container" style={{ flex: 1, padding: '2rem 1.5rem' }}>
                {children}
            </main>
            <footer className="glass" style={{ padding: '2rem 0', marginTop: '4rem', textAlign: 'center', borderTop: '1px solid var(--glass-border)' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                    &copy; {new Date().getFullYear()} FrikiStore - Pokémon Card Collector Shop.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                    <Link to="/rules" style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textDecoration: 'underline' }}>¿Qué sigue después de comprar?</Link>
                    <Link to="/terms" style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textDecoration: 'underline' }}>Términos y Condiciones</Link>
                </div>
            </footer>
        </div >
    );
};

export default Layout;
