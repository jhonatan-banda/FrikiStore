import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { User, Mail, Phone, AtSign, Save } from 'lucide-react';

const UserDashboard: React.FC = () => {
    const { currentUser, updateProfile, claims, cards, removeClaim } = useStore();

    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(currentUser?.name || '');
    const [username, setUsername] = useState(currentUser?.username || '');
    const [whatsapp, setWhatsapp] = useState(currentUser?.whatsapp || '');

    if (!currentUser) {
        return <div className="glass" style={{ padding: '2rem', textAlign: 'center', marginTop: '2rem' }}>Por favor, inicia sesión para ver tu panel.</div>;
    }


    const handleSaveProfile = async () => {
        const result = await updateProfile(name, username, whatsapp);
        if (result?.error) {
            // Already handled in store context? 
            // In StoreContext.tsx line 319 we returned error, but didn't showToast for ERROR? 
            // Actually I did showToast in completeProfile but NOT in updateProfile's error case?
            // Actually I'll let updateProfile handle its OWN showToast for success, but returning error here.
        } else {
            setIsEditing(false);
        }
    };

    const userClaims = claims.filter(c => c.user_id === currentUser.uid);

    return (
        <div className="animate-fade-in" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
            <div className="dashboard-grid">
                <div className="dashboard-sticky-sidebar">
                    <div className="glass" style={{ padding: '2rem', borderRadius: '1rem' }}>
                        <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <User className="primary-text" /> Mi Perfil
                        </h2>

                        <div style={{ display: 'grid', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                                    <Mail size={16} /> Correo Electrónico
                                </label>
                                <input
                                    type="text"
                                    value={currentUser.email}
                                    disabled
                                    className="form-input"
                                    style={{ opacity: 0.7 }}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                                    <User size={16} /> Nombre Completo
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    disabled={!isEditing}
                                    className="form-input"
                                    style={{ background: isEditing ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)' }}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                                    <AtSign size={16} /> Nombre de Usuario (@)
                                </label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    disabled={!isEditing}
                                    className="form-input"
                                    style={{ background: isEditing ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)' }}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                                    <Phone size={16} /> WhatsApp
                                </label>
                                <div className="phone-input-container">
                                    <PhoneInput
                                        country={'mx'}
                                        value={whatsapp}
                                        onChange={phone => setWhatsapp('+' + phone)}
                                        disabled={!isEditing}
                                        placeholder="+52 123 456 7890"
                                        inputStyle={{
                                            width: '100%',
                                            height: 'auto',
                                            paddingLeft: '3rem',
                                            paddingTop: '0.75rem',
                                            paddingBottom: '0.75rem',
                                            borderRadius: '0.5rem',
                                            background: isEditing ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)',
                                            border: '1px solid var(--glass-border)',
                                            color: '#fff',
                                            fontSize: '1rem'
                                        }}
                                        buttonStyle={{
                                            background: 'transparent',
                                            border: 'none',
                                            borderRadius: '0.5rem 0 0 0.5rem',
                                            paddingLeft: '0.5rem'
                                        }}
                                        dropdownStyle={{
                                            background: '#1a1a1a',
                                            color: '#fff',
                                            border: '1px solid var(--glass-border)',
                                            borderRadius: '0.5rem'
                                        }}
                                    />
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                            {isEditing ? (
                                <>
                                    <button
                                        onClick={() => {
                                            setIsEditing(false);
                                            setName(currentUser.name);
                                            setUsername(currentUser.username);
                                            setWhatsapp(currentUser.whatsapp);
                                        }}
                                        className="btn-secondary"
                                        style={{ padding: '0.75rem 1.5rem', borderRadius: '0.5rem', border: '1px solid var(--glass-border)', cursor: 'pointer' }}
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        onClick={handleSaveProfile}
                                        className="btn-primary"
                                        style={{ padding: '0.75rem 1.5rem', borderRadius: '0.5rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}
                                    >
                                        <Save size={18} /> Guardar
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="btn-primary"
                                    style={{ padding: '0.75rem 1.5rem', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: 600 }}
                                >
                                    Editar Perfil
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                <div className="glass" style={{ padding: '2rem', borderRadius: '1rem', overflow: 'hidden' }}>
                    <h2 style={{ marginBottom: '1.5rem' }}>Mis Reclamos ({userClaims.length})</h2>
                    {userClaims.length === 0 ? (
                        <p style={{ color: 'var(--text-muted)' }}>No has reclamado ninguna carta aún.</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {userClaims.map(claim => {
                                const card = cards.find(c => c.id === claim.card_id);
                                if (!card) return null;

                                let statusColor = 'var(--text-muted)';
                                let statusText = 'Pendiente';

                                if (claim.status === 'rejected') {
                                    statusColor = 'var(--danger)';
                                    statusText = 'Rechazado';
                                } else if (card.status === 'Closed') {
                                    statusColor = 'var(--primary)';
                                    statusText = 'Cerrado';
                                } else {
                                    statusColor = '#f59e0b';
                                    statusText = 'Activo';
                                }

                                return (
                                    <div key={claim.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem', border: '1px solid var(--glass-border)', overflow: 'hidden' }}>
                                        <img src={card.image} alt={card.name} style={{ width: '60px', height: '84px', objectFit: 'cover', borderRadius: '0.25rem', flexShrink: 0 }} />
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{card.name}</h3>
                                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(claim.timestamp).toLocaleDateString()}</p>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem', flexShrink: 0 }}>
                                            <div style={{ padding: '0.25rem 0.75rem', borderRadius: '1rem', border: `1px solid ${statusColor}`, color: statusColor, fontSize: '0.75rem', fontWeight: 600 }}>
                                                {statusText}
                                            </div>
                                            {card.status === 'Available' && (
                                                <button
                                                    onClick={() => {
                                                        if (window.confirm('¿Seguro?')) {
                                                            removeClaim(claim.id);
                                                        }
                                                    }}
                                                    style={{ background: 'transparent', color: 'var(--danger)', border: 'none', fontSize: '0.7rem', textDecoration: 'underline', cursor: 'pointer' }}
                                                >
                                                    Retirar
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;
