import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext.tsx';
import type { PokemonCard, Claim } from '../../types';
import { Plus, Power, Users, FileDown, MessageCircle, Star, Trash2, X, Check } from 'lucide-react';
import { exportWinnersToCSV } from '../../utils/export.ts';
import { format } from 'date-fns';
import { Navigate } from 'react-router-dom';
import { AddCardForm } from './AddCardForm.tsx';

const AdminDashboard: React.FC = () => {
    const { 
        cards, claims, closeCard, deleteCard, rejectClaim, getWinner,
        currentUser, loadingAuth 
    } = useStore();
    const [showAddForm, setShowAddForm] = useState(false);
    const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
    const [confirmingAction, setConfirmingAction] = useState<{ type: 'close' | 'delete', id: string } | null>(null);

    // Stats
    const totalCards = cards.length;
    const activeCards = cards.filter(c => c.status === 'Available').length;
    const closedCards = cards.filter(c => c.status === 'Closed').length;
    const totalClaims = claims.length;

    const handleExport = () => {
        exportWinnersToCSV(cards, getWinner);
    };

    const getWhatsappLink = (winner: Claim, card: PokemonCard) => {
        const text = `Hello ${winner.name}, you won the Pokémon card ${card.name} for $${card.price}.`;
        return `https://wa.me/${winner.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
    };

    const handleConfirm = () => {
        if (!confirmingAction) return;
        if (confirmingAction.type === 'close') closeCard(confirmingAction.id);
        if (confirmingAction.type === 'delete') deleteCard(confirmingAction.id);
        setConfirmingAction(null);
    };

    if (loadingAuth) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <div className="animate-pulse" style={{ color: 'var(--primary)', fontSize: '1.25rem' }}>Verificando permisos...</div>
            </div>
        );
    }

    if (!currentUser || !currentUser.isAdmin) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="animate-fade-in">
            <div className="admin-header">
                <div className="admin-header-text">
                    <h1 className="gradient-text">Admin Dashboard</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Maneja tu inventario y revisa reclamos.</p>
                </div>
                <div className="admin-header-actions">
                    <button
                        onClick={handleExport}
                        className="glass"
                        style={{ padding: '0.75rem 1.25rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)' }}
                    >
                        <FileDown size={18} />
                        <span className="hide-on-mobile">Export Winners</span>
                    </button>
                    <button
                        onClick={() => setShowAddForm(!showAddForm)}
                        style={{ padding: '0.75rem 1.5rem', borderRadius: '1rem', background: showAddForm ? 'rgba(255,255,255,0.1)' : 'var(--primary)', color: showAddForm ? '#fff' : '#000', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', border: showAddForm ? '1px solid var(--glass-border)' : 'none' }}
                    >
                        {showAddForm ? <X size={18} /> : <Plus size={18} />}
                        {showAddForm ? 'Cerrar' : 'Nueva Carta'}
                    </button>
                </div>
            </div>
            
            {/* Add Card Form Inline */}
            {showAddForm && (
                <div className="animate-fade-in">
                    <AddCardForm onClose={() => setShowAddForm(false)} />
                </div>
            )}

            {/* Stats Overview */}
            <div className="admin-stats-grid">
                <div className="glass stat-card">
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Total</p>
                    <p className="stat-value">{totalCards}</p>
                </div>
                <div className="glass stat-card">
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Activas</p>
                    <p className="stat-value" style={{ color: 'var(--success)' }}>{activeCards}</p>
                </div>
                <div className="glass stat-card">
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Cerradas</p>
                    <p className="stat-value" style={{ color: 'var(--danger)' }}>{closedCards}</p>
                </div>
                <div className="glass stat-card">
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Reclamos</p>
                    <p className="stat-value" style={{ color: 'var(--primary)' }}>{totalClaims}</p>
                </div>
            </div>

            {/* Inventory Management Table */}
            <div className="admin-table-container">
                <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 style={{ fontSize: '1.25rem' }}>Gestión de Inventario</h2>
                </div>
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Carta</th>
                            <th>Reclamo</th>
                            <th>Precio</th>
                            <th>Categoría</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                        <tbody>
                            {cards.map((card: PokemonCard) => (
                                <tr key={card.id} className={selectedCardId === card.id ? 'admin-row-selected' : ''} style={{ position: 'relative' }}>
                                    <td data-label="Carta">
                                        <div className="admin-card-info">
                                            {selectedCardId === card.id && (
                                                <div className="selected-card-marker">
                                                    <Star size={12} fill="var(--primary)" color="var(--primary)" />
                                                </div>
                                            )}
                                            <img src={card.image} alt={card.name} loading="lazy" className="admin-card-img" />
                                            <div style={{ textAlign: 'left' }}>
                                                <p style={{ fontWeight: 600 }}>{card.name}</p>
                                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{card.language}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td data-label="Reclamo">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: claims.filter(c => c.card_id === card.id).length > 0 ? 'var(--primary)' : 'var(--text-muted)' }}>
                                            <Users size={14} />
                                            <span style={{ fontWeight: 600 }}>{claims.filter(c => c.card_id === card.id).length}</span>
                                        </div>
                                    </td>
                                    <td data-label="Precio" style={{ fontWeight: 600, color: 'var(--primary)' }}>${card.price}</td>
                                    <td data-label="Categoría" style={{ color: 'var(--text-muted)' }}>
                                        {card.category === 'Playable' ? 'Jugable' : card.category}
                                    </td>
                                    <td data-label="Estado">
                                        <span className={`badge ${card.status === 'Available' ? 'badge-available' : 'badge-closed'}`}>
                                            {card.status}
                                        </span>
                                    </td>
                                    <td data-label="Acciones">
                                        <div className="admin-actions">
                                            {confirmingAction?.id === card.id ? (
                                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                    <button onClick={handleConfirm} className="glass" style={{ padding: '0.5rem', borderRadius: '0.5rem', color: 'var(--success)' }} title="Confirm"><Check size={16} /></button>
                                                    <button onClick={() => setConfirmingAction(null)} className="glass" style={{ padding: '0.5rem', borderRadius: '0.5rem', color: 'var(--text-muted)' }} title="Cancel"><X size={16} /></button>
                                                </div>
                                            ) : (
                                                <>
                                                    {card.status === 'Available' && (
                                                        <button
                                                            onClick={() => setConfirmingAction({ type: 'close', id: card.id })}
                                                            className="glass"
                                                            style={{ padding: '0.6rem', borderRadius: '0.75rem', color: 'var(--danger)' }}
                                                            title="Close Card"
                                                        >
                                                            <Power size={18} />
                                                        </button>
                                                    )}
                                                    <button
                                                        onClick={() => setSelectedCardId(selectedCardId === card.id ? null : card.id)}
                                                        className="glass"
                                                        style={{
                                                            padding: '0.5rem 1rem',
                                                            borderRadius: '0.75rem',
                                                            color: selectedCardId === card.id ? '#000' : 'var(--primary)',
                                                            background: selectedCardId === card.id ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: '0.4rem',
                                                            fontSize: '0.875rem',
                                                            fontWeight: 600,
                                                            border: selectedCardId === card.id ? 'none' : '1px solid var(--glass-border)'
                                                        }}
                                                        title="View Claims"
                                                    >
                                                        <Users size={16} />
                                                        <span>{selectedCardId === card.id ? 'Viendo' : 'Reclamos'}</span>
                                                    </button>
                                                    <button
                                                        onClick={() => setConfirmingAction({ type: 'delete', id: card.id })}
                                                        className="glass"
                                                        style={{ padding: '0.6rem', borderRadius: '0.75rem', color: 'var(--danger)' }}
                                                        title="Delete Card"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            {/* Claims and Winner Detail Viewer */}
            {selectedCardId && (
                <div className="glass claims-viewer animate-fade-in">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <div>
                            <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                                Claims for: <span style={{ color: 'var(--primary)' }}>{cards.find(c => c.id === selectedCardId)?.name}</span>
                            </h3>
                            <p style={{ color: 'var(--text-muted)' }}>Detailed list of all participants for this card.</p>
                        </div>
                        <button
                            onClick={() => setSelectedCardId(null)}
                            style={{
                                padding: '0.75rem 1.25rem',
                                borderRadius: '1rem',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid var(--glass-border)',
                                color: 'var(--text-muted)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <X size={18} />
                            Cerrar Visor
                        </button>
                    </div>

                    <div className="claims-grid">
                        {/* Claims Table */}
                        <div>
                            <h4 style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>All Claims (Chronological)</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {claims.filter((c: Claim) => c.card_id === selectedCardId)
                                    .sort((a: Claim, b: Claim) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
                                    .map((claim: Claim, index: number) => (
                                        <div key={claim.id} className="glass" style={{ padding: '1rem', borderRadius: '1rem', background: index === 0 && claim.status !== 'rejected' ? 'rgba(34,197,94,0.05)' : 'rgba(255,255,255,0.02)', border: index === 0 && claim.status !== 'rejected' ? '1px solid var(--success)' : '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <div style={{ flex: 1 }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                    <p style={{ fontWeight: 600, textDecoration: claim.status === 'rejected' ? 'line-through' : 'none', color: claim.status === 'rejected' ? 'var(--danger)' : '#fff' }}>
                                                        {claim.name} {claim.status === 'rejected' && '(Rechazado)'}
                                                    </p>
                                                    {index === 0 && claim.status !== 'rejected' && <span style={{ fontSize: '0.7rem', color: 'var(--success)', fontWeight: 700, textTransform: 'uppercase' }}>Winner</span>}
                                                </div>
                                                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{claim.whatsapp}</p>

                                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                                                    {format(new Date(claim.timestamp), 'MMM d, HH:mm:ss.SSS')}
                                                </p>
                                            </div>
                                            {index > 0 && claim.status !== 'rejected' && (
                                                <button
                                                    onClick={() => {
                                                        if (window.confirm('¿Seguro que quieres pasar directamente a ' + claim.name + '? Esta acción descartará a los participantes anteriores.')) {
                                                            // Reject all claims from index 0 to index - 1
                                                            const claimsToReject = claims.filter(c => c.card_id === selectedCardId && c.status !== 'rejected')
                                                                .sort((a,b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
                                                                .slice(0, index);
                                                            
                                                            claimsToReject.forEach(c => rejectClaim(c.id));
                                                        }
                                                    }}
                                                    className="glass"
                                                    style={{ padding: '0.5rem', borderRadius: '0.75rem', color: 'var(--primary)', marginLeft: '1rem' }}
                                                    title="Hacer ganador"
                                                >
                                                    <span style={{ fontSize: '0.75rem', fontWeight: 600, marginRight: '0.25rem' }}>Elegir</span>
                                                    <Check size={14} />
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                {claims.filter((c: Claim) => c.card_id === selectedCardId).length === 0 && <p style={{ color: 'var(--text-muted)' }}>No claims yet.</p>}
                            </div>
                        </div>

                        {/* Winner Overview */}
                        <div>
                            <h4 style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>Winner Status</h4>
                            {(() => {
                                const card = cards.find(c => c.id === selectedCardId);
                                if (card?.status === 'Closed') {
                                    const winner = getWinner(selectedCardId);
                                    if (!winner) return <p style={{ color: 'var(--text-muted)' }}>No hay ganadores válidos (todos descartados o nadie reclamó).</p>;
                                    return (
                                        <div className="glass" style={{ padding: '2rem', borderRadius: '1.5rem', background: 'rgba(34, 197, 94, 0.05)', border: '1px solid var(--success)' }}>
                                            <div style={{ textAlign: 'center' }}>
                                                <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                                                    <Star color="#000" fill="#000" size={32} />
                                                </div>
                                                <h5 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{winner?.name}</h5>
                                                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{winner?.whatsapp}</p>

                                                <button
                                                    onClick={() => {
                                                        if (winner && window.confirm('¿Seguro que deseas pasar al siguiente ganador? Esta acción descartará a ' + winner.name)) {
                                                            rejectClaim(winner.id || '');
                                                        }
                                                    }}
                                                    style={{ width: '100%', marginBottom: '1rem', padding: '0.75rem', borderRadius: '1rem', background: 'rgba(255,0,0,0.1)', color: 'var(--danger)', border: '1px solid var(--danger)', fontWeight: 600, cursor: 'pointer' }}
                                                >
                                                    Pasar al siguiente ganador
                                                </button>

                                                <a
                                                    href={winner && card ? getWhatsappLink(winner, card) : '#'}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        gap: '0.5rem',
                                                        padding: '1rem',
                                                        borderRadius: '1rem',
                                                        background: '#25D366',
                                                        color: '#fff',
                                                        fontWeight: 700
                                                    }}
                                                >
                                                    <MessageCircle size={20} />
                                                    Contact via WhatsApp
                                                </a>
                                            </div>
                                        </div>
                                    );
                                } else {
                                    return (
                                        <div className="glass" style={{ padding: '2rem', borderRadius: '1.5rem', textAlign: 'center' }}>
                                            <Power size={32} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
                                            <p>Card is still active. Close the card to finalize the winner.</p>
                                        </div>
                                    );
                                }
                            })()}
                        </div>
                    </div>
                </div>
            )}


        </div>
    );
};

export default AdminDashboard;
