import React from 'react';
import type { PokemonCard, Claim } from '../types';
import { Clock, Globe, Tag } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface CardProps {
    card: PokemonCard;
    userClaim?: Claim | null;
    onClaim: (card: PokemonCard) => void;
    onRemoveClaim?: (claimId: string) => void;
    layout?: 'grid' | 'list';
}

const Card: React.FC<CardProps> = ({ card, userClaim, onClaim, onRemoveClaim, layout = 'grid' }) => {
    const timeSince = formatDistanceToNow(new Date(card.publish_date), { addSuffix: true });

    if (layout === 'list') {
        return (
            <div className="glass glass-card animate-fade-in" style={{ display: 'flex', alignItems: 'center', padding: '1rem', gap: '1.5rem' }}>
                <div className="card-image-container" style={{ width: '120px', height: '160px', flexShrink: 0, overflow: 'hidden', borderRadius: '0.75rem' }}>
                    <img
                        src={card.image}
                        alt={card.name}
                        loading="lazy"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            padding: '0.5rem',
                            transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
                        }}
                    />
                </div>

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h3 style={{ fontSize: '1.25rem', color: '#fff' }}>{card.name}</h3>
                            <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                    <Globe size={14} /> <span>{card.language}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                    <Tag size={14} /> <span>{card.category}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                    <Clock size={14} /> <span>{timeSince}</span>
                                </div>
                            </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>${card.price}</div>
                            <span className={`badge ${card.status === 'Available' ? 'badge-available' : 'badge-closed'}`} style={{ marginTop: '0.5rem' }}>
                                {card.status}
                            </span>
                        </div>
                    </div>

                    <div style={{ marginTop: '0.5rem' }}>
                        {userClaim ? (
                            <button
                                onClick={() => onRemoveClaim && onRemoveClaim(userClaim.id)}
                                disabled={card.status === 'Closed'}
                                style={{
                                    width: 'fit-content',
                                    padding: '0.6rem 1.5rem',
                                    borderRadius: '0.75rem',
                                    background: 'var(--glass-border)',
                                    color: '#ef4444',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                    border: '1px solid #ef4444'
                                }}
                            >
                                Quitar postulación
                            </button>
                        ) : (
                            <button
                                onClick={() => onClaim(card)}
                                disabled={card.status === 'Closed'}
                                style={{
                                    width: 'fit-content',
                                    padding: '0.6rem 1.5rem',
                                    borderRadius: '0.75rem',
                                    background: card.status === 'Available' ? 'linear-gradient(135deg, var(--primary) 0%, #eab308 100%)' : 'var(--glass-border)',
                                    color: card.status === 'Available' ? '#000' : 'var(--text-muted)',
                                    fontWeight: 700,
                                    cursor: card.status === 'Available' ? 'pointer' : 'not-allowed',
                                    border: 'none'
                                }}
                            >
                                {card.status === 'Available' ? 'Reclamar carta' : 'Agotado'}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="glass glass-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="card-image-container" style={{ position: 'relative', paddingTop: '100%', overflow: 'hidden' }}>
                <img
                    src={card.image}
                    alt={card.name}
                    loading="lazy"
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        padding: '1.5rem',
                        transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}
                />
                <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
                    <span className={`badge ${card.status === 'Available' ? 'badge-available' : 'badge-closed'}`}>
                        {card.status}
                    </span>
                </div>
            </div>

            <div style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h3 style={{ fontSize: '1rem', color: '#fff' }}>{card.name}</h3>
                    <span style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--primary)' }}>${card.price}</span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Globe size={14} />
                        <span>{card.language}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Tag size={14} />
                        <span>{card.category}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Clock size={14} />
                        <span>{timeSince}</span>
                    </div>
                </div>

                {userClaim ? (
                    <button
                        onClick={() => onRemoveClaim && onRemoveClaim(userClaim.id)}
                        disabled={card.status === 'Closed'}
                        style={{
                            marginTop: 'auto',
                            width: '100%',
                            padding: '0.6rem',
                            borderRadius: '0.75rem',
                            background: 'var(--glass-border)',
                            color: '#ef4444', // red color for cancel
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            cursor: 'pointer',
                            border: '1px solid #ef4444',
                            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.1)'
                        }}
                    >
                        Quitar postulación
                    </button>
                ) : (
                    <button
                        onClick={() => onClaim(card)}
                        disabled={card.status === 'Closed'}
                        style={{
                            marginTop: 'auto',
                            width: '100%',
                            padding: '0.6rem',
                            borderRadius: '0.75rem',
                            background: card.status === 'Available' ? 'linear-gradient(135deg, var(--primary) 0%, #eab308 100%)' : 'var(--glass-border)',
                            color: card.status === 'Available' ? '#000' : 'var(--text-muted)',
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            cursor: card.status === 'Available' ? 'pointer' : 'not-allowed',
                            boxShadow: card.status === 'Available' ? '0 4px 12px rgba(254, 203, 5, 0.3)' : 'none'
                        }}
                    >
                        {card.status === 'Available' ? 'Reclamar carta' : 'Agotado'}
                    </button>
                )}
            </div>
        </div>
    );
};

export default Card;
