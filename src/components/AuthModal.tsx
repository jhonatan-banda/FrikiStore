import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { Mail, Lock, User, AtSign, Send } from 'lucide-react';

const AuthModal: React.FC = () => {
    const {
        pendingGoogleUser,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        completeProfile,
        isAuthModalOpen,
        setIsAuthModalOpen,
        checkAvailability
    } = useStore();

    const [mode, setMode] = useState<'signin' | 'signup'>('signin');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [username, setUsername] = useState('');
    const [whatsapp, setWhatsapp] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [loading, setLoading] = useState(false);

    if (!isAuthModalOpen && !pendingGoogleUser) return null;

    const isSetup = !!pendingGoogleUser;

    const handleEmailSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg('');
        setLoading(true);

        try {
            if (mode === 'signin') {
                const { error } = await signInWithEmail(email, password);
                if (error) setErrorMsg(error);
            } else {
                if (!name || !username || !whatsapp) {
                    setErrorMsg('Por favor completa todos los campos del perfil');
                    setLoading(false);
                    return;
                }

                // Pre-check duplicates
                if (await checkAvailability({ email })) {
                    setErrorMsg('Este correo ya está registrado.');
                    setLoading(false);
                    return;
                }
                if (await checkAvailability({ username })) {
                    setErrorMsg('Este nombre de usuario ya está en uso.');
                    setLoading(false);
                    return;
                }
                if (await checkAvailability({ whatsapp })) {
                    setErrorMsg('Este número de WhatsApp ya está registrado.');
                    setLoading(false);
                    return;
                }
                
                // Directly sign up (removed OTP)
                const { error } = await signUpWithEmail(email, password, name, username, whatsapp);
                if (error) setErrorMsg(error);
            }
        } finally {
            setLoading(false);
        }
    };


    const handleProfileSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg('');
        if (name && username && whatsapp) {
            setLoading(true);
            
            // Pre-check duplicates (for Google Setup)
            if (await checkAvailability({ username })) {
                setErrorMsg('Este nombre de usuario ya está en uso.');
                setLoading(false);
                return;
            }
            if (await checkAvailability({ whatsapp })) {
                setErrorMsg('Este número de WhatsApp ya está registrado.');
                setLoading(false);
                return;
            }

            const { error } = await completeProfile(name, username, whatsapp);
            setLoading(false);
            if (error) {
                setErrorMsg(error);
            }
        }
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem'
        }}>
            <div
                onClick={() => setIsAuthModalOpen(false)}
                style={{ position: 'absolute', width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)' }}
            />

            <div className="glass animate-fade-in" style={{
                position: 'relative', width: '100%', maxWidth: '450px',
                borderRadius: '2rem', padding: '2.5rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                maxHeight: '90vh', overflowY: 'auto'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>
                        {isSetup ? 'Completa tu Perfil' : (mode === 'signin' ? 'Iniciar Sesión' : 'Crear Cuenta')}
                    </h2>
                    <p style={{ color: 'var(--text-muted)' }}>
                        {isSetup 
                            ? `¡Bienvenido ${pendingGoogleUser?.email}! Por favor completa tus datos.` 
                            : 'Inicia sesión o crea una cuenta para reclamar cartas.'}
                    </p>
                </div>

                {errorMsg && (
                    <div style={{ padding: '0.75rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', borderRadius: '0.5rem', color: '#ef4444', marginBottom: '1rem', fontSize: '0.875rem' }}>
                        {errorMsg}
                    </div>
                )}

                {isSetup ? (
                    <form onSubmit={handleProfileSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)', marginLeft: '0.5rem' }}>Nombre Completo</label>
                            <div style={{ position: 'relative' }}>
                                <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
                                <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="Ash Ketchum"
                                    style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: '#fff', outline: 'none' }}
                                />
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)', marginLeft: '0.5rem' }}>Nombre de Usuario (Username)</label>
                            <div style={{ position: 'relative' }}>
                                <AtSign size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
                                <input type="text" required value={username} onChange={e => setUsername(e.target.value)} placeholder="ash_master"
                                    style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: '#fff', outline: 'none' }}
                                />
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)', marginLeft: '0.5rem' }}>Número de WhatsApp</label>
                            <div className="phone-input-container">
                                <PhoneInput
                                    country={'mx'}
                                    value={whatsapp}
                                    onChange={phone => setWhatsapp('+' + phone)}
                                    placeholder="+52 123 456 7890"
                                    inputStyle={{
                                        width: '100%',
                                        height: 'auto',
                                        paddingLeft: '3rem',
                                        paddingTop: '1rem',
                                        paddingBottom: '1rem',
                                        borderRadius: '1rem',
                                        background: 'rgba(255,255,255,0.05)',
                                        border: '1px solid var(--glass-border)',
                                        color: '#fff',
                                        fontSize: '1rem'
                                    }}
                                    buttonStyle={{
                                        background: 'transparent',
                                        border: 'none',
                                        borderRadius: '1rem 0 0 1rem',
                                        paddingLeft: '0.5rem'
                                    }}
                                    dropdownStyle={{
                                        background: '#1a1a1a',
                                        color: '#fff',
                                        border: '1px solid var(--glass-border)',
                                        borderRadius: '1rem'
                                    }}
                                />
                            </div>
                        </div>

                        <button type="submit" disabled={loading} style={{ marginTop: '1rem', padding: '1rem', borderRadius: '1rem', background: 'linear-gradient(135deg, var(--primary) 0%, #3b4cca 100%)', color: '#fff', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: loading ? 'not-allowed' : 'pointer', border: 'none', opacity: loading ? 0.7 : 1 }}>
                            <Send size={18} /> {loading ? 'Procesando...' : 'Finalizar Registro'}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleEmailSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)', marginLeft: '0.5rem' }}>Correo Electrónico</label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
                                <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="correo@ejemplo.com"
                                    style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: '#fff', outline: 'none' }}
                                />
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)', marginLeft: '0.5rem' }}>Contraseña</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
                                <input type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••"
                                    style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: '#fff', outline: 'none' }}
                                />
                            </div>
                        </div>

                        {mode === 'signup' && (
                            <>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)', marginLeft: '0.5rem' }}>Nombre Completo</label>
                                    <div style={{ position: 'relative' }}>
                                        <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
                                        <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="Ash Ketchum"
                                            style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: '#fff', outline: 'none' }}
                                        />
                                    </div>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)', marginLeft: '0.5rem' }}>Nombre de Usuario (Username)</label>
                                    <div style={{ position: 'relative' }}>
                                        <AtSign size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
                                        <input type="text" required value={username} onChange={e => setUsername(e.target.value)} placeholder="ash_master"
                                            style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: '#fff', outline: 'none' }}
                                        />
                                    </div>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)', marginLeft: '0.5rem' }}>WhatsApp</label>
                                    <div className="phone-input-container">
                                        <PhoneInput
                                            country={'mx'}
                                            value={whatsapp}
                                            onChange={phone => setWhatsapp('+' + phone)}
                                            placeholder="+52 123 456 7890"
                                            inputStyle={{
                                                width: '100%',
                                                height: 'auto',
                                                paddingLeft: '3rem',
                                                paddingTop: '1rem',
                                                paddingBottom: '1rem',
                                                borderRadius: '1rem',
                                                background: 'rgba(255,255,255,0.05)',
                                                border: '1px solid var(--glass-border)',
                                                color: '#fff',
                                                fontSize: '1rem'
                                            }}
                                            buttonStyle={{
                                                background: 'transparent',
                                                border: 'none',
                                                borderRadius: '1rem 0 0 1rem',
                                                paddingLeft: '0.5rem'
                                            }}
                                            dropdownStyle={{
                                                background: '#1a1a1a',
                                                color: '#fff',
                                                border: '1px solid var(--glass-border)',
                                                borderRadius: '1rem'
                                            }}
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        <button type="submit" disabled={loading} style={{ marginTop: '0.5rem', padding: '1rem', borderRadius: '1rem', background: 'linear-gradient(135deg, var(--primary) 0%, #3b4cca 100%)', color: '#fff', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: loading ? 'not-allowed' : 'pointer', border: 'none', opacity: loading ? 0.7 : 1 }}>
                            {loading ? 'Procesando...' : (mode === 'signin' ? 'Iniciar Sesión' : 'Crear Cuenta')}
                        </button>

                        <div style={{ textAlign: 'center', marginTop: '0.5rem' }}>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                                {mode === 'signin' ? '¿No tienes cuenta? ' : '¿Ya tienes cuenta? '}
                            </span>
                            <button
                                type="button"
                                onClick={() => {
                                    setMode(mode === 'signin' ? 'signup' : 'signin')
                                    setErrorMsg('');
                                }}
                                style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem' }}
                            >
                                {mode === 'signin' ? 'Regístrate' : 'Inicia Sesión'}
                            </button>
                        </div>

                        <div style={{ width: '100%', height: '1px', background: 'var(--glass-border)', margin: '0.5rem 0' }} />

                        <button 
                            type="button" 
                            onClick={() => {
                                setLoading(true);
                                signInWithGoogle();
                            }} 
                            disabled={loading}
                            style={{ 
                                width: '100%', padding: '1rem', borderRadius: '1rem', background: '#fff', color: '#000', fontWeight: 700, 
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                                opacity: loading ? 0.7 : 1
                            }}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            {loading ? 'Conectando...' : 'Continuar con Google'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default AuthModal;
