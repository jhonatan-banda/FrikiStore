import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { PokemonCard } from '../types';
import { X, Send, User, Phone, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface ClaimModalProps {
    card: PokemonCard;
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

const ClaimModal: React.FC<ClaimModalProps> = ({ card, isOpen, onClose, onConfirm }) => {
    const { currentUser } = useStore();

    // Bloquear el scroll de la página mientras el modal esté abierto y limpiarlo al desmontar.
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    if (!isOpen || !currentUser) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onConfirm();
    };

    const modalContent = (
        <div 
            className="claim-modal-overlay animate-fade-in"
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 9999,
                display: 'flex',
                alignItems: 'flex-start', // Cambio a flex-start para que el scroll funcione si desborda
                justifyContent: 'center',
                padding: '2rem 1rem', // Agregar espaciado arriba y abajo
                overflowY: 'auto', // Permite scroll del propio contenido del modal si es más alto
                transition: 'opacity 0.3s ease'
            }}
        >
            <div 
                onClick={onClose} 
                style={{ 
                    position: 'fixed', 
                    inset: 0, 
                    background: 'rgba(5, 10, 20, 0.8)', 
                    backdropFilter: 'blur(10px)',
                    zIndex: -1
                }} 
            />

            <div 
                className="claim-modal-container glass animate-slide-up" 
                style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '900px',
                    display: 'flex',
                    background: 'rgba(15, 23, 42, 0.75)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: '1.5rem',
                    boxShadow: '0 40px 100px -20px rgba(0, 0, 0, 0.9)',
                    margin: 'auto', // Permite que se centre verticalmente si hay espacio, o baje si no lo hay
                    overflow: 'hidden',
                }}
            >
                <button
                    onClick={onClose}
                    className="modal-close-btn"
                    style={{ 
                        position: 'absolute', 
                        top: '1rem', 
                        right: '1rem', 
                        background: 'rgba(255,255,255,0.1)', 
                        border: 'none',
                        color: '#fff',
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 20,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                    }}
                >
                    <X size={18} />
                </button>

                <div className="claim-modal-layout" style={{ display: 'flex', width: '100%' }}>
                    
                    {/* Left Column: Visuals */}
                    <div className="claim-visual-section" style={{ 
                        flex: '1', 
                        background: 'linear-gradient(145deg, rgba(20,30,50,0.6) 0%, rgba(10,15,25,0.9) 100%)', 
                        display: 'flex', 
                        flexDirection: 'column',
                        alignItems: 'center', 
                        justifyContent: 'center',
                        padding: '3rem 2rem',
                        position: 'relative',
                        borderRight: '1px solid rgba(255,255,255,0.05)'
                    }}>
                        <div style={{
                            position: 'absolute',
                            width: '200px',
                            height: '200px',
                            background: 'var(--primary)',
                            filter: 'blur(100px)',
                            opacity: 0.15,
                            borderRadius: '50%',
                            zIndex: 0
                        }}></div>
                        
                        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div className="card-image-wrapper floating-card" style={{
                                position: 'relative',
                                borderRadius: '1rem',
                                padding: '0.5rem',
                                background: 'linear-gradient(145deg, rgba(255,255,255,0.1), rgba(0,0,0,0.4))',
                                boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
                            }}>
                                <img 
                                    src={card.image} 
                                    alt={card.name} 
                                    style={{ 
                                        width: '100%', 
                                        maxWidth: '240px',
                                        height: 'auto', 
                                        borderRadius: '0.75rem',
                                        display: 'block'
                                    }} 
                                />
                            </div>
                            
                            <div className="price-tag-modern" style={{ 
                                marginTop: '1.5rem',
                                background: 'rgba(0,0,0,0.6)',
                                border: '1px solid var(--primary)',
                                color: 'var(--primary)',
                                padding: '0.75rem 1.75rem',
                                borderRadius: '2rem',
                                fontWeight: 800,
                                fontSize: '1.25rem',
                                boxShadow: '0 0 20px rgba(255, 203, 5, 0.15)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}>
                                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>PRECIO:</span> ${card.price}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Information & Form */}
                    <div className="claim-form-section" style={{ 
                        flex: '1.3', 
                        padding: '3rem',
                        display: 'flex', 
                        flexDirection: 'column',
                        justifyContent: 'center',
                        position: 'relative'
                    }}>
                        <div style={{ marginBottom: '2rem' }}>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255, 203, 5, 0.1)', color: 'var(--primary)', padding: '0.4rem 1rem', borderRadius: '2rem', marginBottom: '1rem' }}>
                                <ShieldCheck size={14} />
                                <span style={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.7rem' }}>VERIFICACIÓN DE SEGURIDAD</span>
                            </div>
                            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1.1, marginBottom: '0.5rem', color: '#ffffff', letterSpacing: '-0.03em' }}>
                                Confirmar Reclamo
                            </h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
                                Estás reclamando <strong style={{ color: '#ffffff', fontWeight: 700 }}>{card.name}</strong>.
                            </p>
                        </div>

                        <div className="contact-info-card" style={{ 
                            background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)', 
                            borderRadius: '1.25rem', 
                            padding: '1.5rem',
                            border: '1px solid rgba(255,255,255,0.08)',
                            marginBottom: '2rem'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', color: 'var(--success)' }}>
                                <ShieldCheck size={18} />
                                <span style={{ fontWeight: 600, fontSize: '0.9rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Verificar contacto</span>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ width: '42px', height: '42px', background: 'rgba(0,0,0,0.3)', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                                        <User size={18} color="var(--text-muted)" />
                                    </div>
                                    <div>
                                        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.1rem' }}>Nombre</p>
                                        <p style={{ fontSize: '1.1rem', fontWeight: 600, color: '#fff' }}>{currentUser.name}</p>
                                    </div>
                                </div>
                                
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ width: '42px', height: '42px', background: 'rgba(0,0,0,0.3)', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                                        <Phone size={18} color="var(--text-muted)" />
                                    </div>
                                    <div>
                                        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.1rem' }}>WhatsApp</p>
                                        <p style={{ fontSize: '1.1rem', fontWeight: 600, color: '#fff' }}>{currentUser.whatsapp}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '2rem' }}>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0, fontStyle: 'italic' }}>
                                * Al reclamar, te comprometes a completar la compra si resultas ganador.
                            </p>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                            <button
                                onClick={onClose}
                                className="glass btn-secondary"
                                style={{ flex: '1', padding: '1rem', borderRadius: '1rem', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }}
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={handleSubmit}
                                className="btn-primary"
                                style={{ 
                                    flex: '1.5', 
                                    padding: '1rem', 
                                    borderRadius: '1rem', 
                                    fontWeight: 700,
                                    fontSize: '1rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    border: 'none',
                                    cursor: 'pointer',
                                    boxShadow: '0 8px 25px rgba(255, 203, 5, 0.4)',
                                }}
                            >
                                <Send size={18} />
                                Reclamar
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{__html: `
                @media (max-width: 768px) {
                    .claim-modal-layout {
                        flex-direction: column !important;
                    }
                    .claim-visual-section {
                        padding: 2rem 1rem !important;
                        border-right: none !important;
                        border-bottom: 1px solid rgba(255,255,255,0.05);
                    }
                    .claim-visual-section img {
                        max-width: 180px !important;
                    }
                    .claim-form-section {
                        padding: 1.5rem !important;
                    }
                    .claim-form-section h2 {
                        font-size: 2rem !important;
                    }
                    .contact-info-card {
                        padding: 1.25rem !important;
                    }
                    .claim-modal-container {
                        max-height: none !important; /* Permitir que ocupe todo su espacio necesario y empuje el overlay */
                        margin-top: 1rem !important;
                        margin-bottom: 1rem !important;
                    }
                }
            `}} />
        </div>
    );

    return createPortal(modalContent, document.body);
};

export default ClaimModal;
