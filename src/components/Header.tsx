import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, LogIn, LogOut, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Header: React.FC = () => {
    const { currentUser, setIsAuthModalOpen, logout } = useStore();

    return (
        <header className="glass" style={{ position: 'sticky', top: 0, zIndex: 100, padding: '1rem 0' }}>
            <div className="container header-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <NavLink to="/" className="gradient-text" style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
                    <img src="/logo.jpg" alt="Logo" style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} />
                    <span>FrikiStore</span>
                </NavLink>

                <nav style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                    <ul className="header-nav" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                        <li>
                            <NavLink to="/" className={({ isActive }) => isActive ? 'nav-active' : 'nav-link'}>Home</NavLink>
                        </li>
                        <li>
                            <NavLink to="/vintage" className={({ isActive }) => isActive ? 'nav-active' : 'nav-link'}>Vintage</NavLink>
                        </li>
                        <li>
                            <NavLink to="/playable" className={({ isActive }) => isActive ? 'nav-active' : 'nav-link'}>Jugable</NavLink>
                        </li>
                        <li>
                            <NavLink to="/claim" className={({ isActive }) => isActive ? 'nav-active' : 'nav-link'}>Claim</NavLink>
                        </li>
                    </ul>
                </nav>

                <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    {currentUser ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <NavLink to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', textDecoration: 'none' }}>
                                <User size={18} />
                                <span style={{ fontWeight: 600, color: '#fff' }}>{currentUser.username}</span>
                            </NavLink>
                            <button
                                onClick={logout}
                                className="glass"
                                style={{ padding: '0.5rem 1rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--danger)' }}
                                title="Log Out"
                            >
                                <LogOut size={16} />
                                Salir
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={() => setIsAuthModalOpen(true)}
                            style={{ padding: '0.5rem 1rem', borderRadius: '0.75rem', background: '#fff', color: '#000', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none' }}
                        >
                            <LogIn size={16} />
                            Iniciar Sesión
                        </button>
                    )}

                    <div style={{ width: '1px', height: '24px', background: 'var(--glass-border)', margin: '0 0.5rem' }}></div>

                    {currentUser?.isAdmin && (
                        <NavLink to="/admin" className="glass" style={{ padding: '0.5rem 1rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)' }}>
                            <LayoutDashboard size={18} />
                            Panel Admin
                        </NavLink>
                    )}
                </div>
            </div>

            <style>{`
        .nav-link {
          color: var(--text-muted);
          transition: var(--transition);
          font-weight: 500;
        }
        .nav-link:hover {
          color: var(--primary);
        }
        .nav-active {
          color: var(--primary);
          font-weight: 600;
          position: relative;
        }
        .nav-active::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 100%;
          height: 2px;
          background: var(--primary);
          border-radius: 2px;
        }
        .primary-text { color: var(--primary); }
      `}</style>
        </header>
    );
};

export default Header;
