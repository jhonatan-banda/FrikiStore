import React, { useState } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import Card from '../components/Card';
import ClaimModal from '../components/ClaimModal';
import type { CardCategory, PokemonCard } from '../types';

interface StorefrontProps {
    category?: CardCategory | 'All';
}

const Storefront: React.FC<StorefrontProps> = ({ category }) => {
    const { cards, claims, addClaim, removeClaim, currentUser, setIsAuthModalOpen, showToast } = useStore();
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [selectedCard, setSelectedCard] = useState<PokemonCard | null>(null);

    const filteredCards = (category && category !== 'All')
        ? cards.filter(c => c.category === category)
        : cards;

    const handleClaim = (card: PokemonCard) => {
        if (!currentUser) {
            setIsAuthModalOpen(true);
            return;
        }
        setSelectedCard(card);
    };

    const handleConfirmClaim = () => {
        if (selectedCard && currentUser) {
            addClaim({
                card_id: selectedCard.id,
                user_id: currentUser.uid,
                name: currentUser.name,
                username: currentUser.username,
                whatsapp: currentUser.whatsapp
            });
            showToast('¡Reclamo enviado! El administrador se contactará contigo.', 'success');
            setSelectedCard(null);
        }
    };

    const getTitle = () => {
        if (category === 'Claim') return 'Claim';
        if (category === 'Playable') return 'Jugable';
        return category || 'Todas las Cartas';
    };

    const getDescription = () => {
        const catName = category === 'Playable' ? 'Jugable' : category;
        if (category && category !== 'All') {
            return `Explora nuestra colección exclusiva de cartas ${catName}.`;
        }
        return 'Explora nuestro inventario completo. ¡Reclama tus favoritas antes que alguien más lo haga!';
    };

    return (
        <div className="animate-fade-in">
            <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
                        {getTitle()}
                    </h1>
                    <p style={{ color: 'var(--text-muted)' }}>
                        {getDescription()}
                    </p>
                </div>

                <div className="glass" style={{ display: 'flex', padding: '0.4rem', borderRadius: '0.75rem', gap: '0.4rem' }}>
                    <button
                        onClick={() => setViewMode('grid')}
                        style={{
                            padding: '0.5rem',
                            borderRadius: '0.5rem',
                            background: viewMode === 'grid' ? 'var(--primary)' : 'transparent',
                            color: viewMode === 'grid' ? '#000' : '#fff',
                            border: 'none',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center'
                        }}
                        title="Cuadrícula"
                    >
                        <LayoutGrid size={20} />
                    </button>
                    <button
                        onClick={() => setViewMode('list')}
                        style={{
                            padding: '0.5rem',
                            borderRadius: '0.5rem',
                            background: viewMode === 'list' ? 'var(--primary)' : 'transparent',
                            color: viewMode === 'list' ? '#000' : '#fff',
                            border: 'none',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center'
                        }}
                        title="Lista"
                    >
                        <List size={20} />
                    </button>
                </div>
            </div>

            {filteredCards.length === 0 ? (
                <div className="glass" style={{ padding: '4rem', textAlign: 'center', borderRadius: '2rem' }}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem' }}>No hay cartas en esta categoría.</p>
                </div>
            ) : (
                <div className={viewMode === 'grid' ? 'grid-cards' : 'list-cards'} style={viewMode === 'list' ? { display: 'flex', flexDirection: 'column', gap: '1.5rem' } : {}}>
                    {filteredCards.map(card => {
                        const userClaim = currentUser
                            ? claims.find(c => c.card_id === card.id && c.user_id === currentUser.uid)
                            : null;

                        return (
                            <Card
                                key={card.id}
                                card={card}
                                userClaim={userClaim}
                                onClaim={handleClaim}
                                onRemoveClaim={removeClaim}
                                layout={viewMode}
                            />
                        );
                    })}
                </div>
            )}

            {selectedCard && (
                <ClaimModal
                    isOpen={!!selectedCard}
                    card={selectedCard}
                    onClose={() => setSelectedCard(null)}
                    onConfirm={handleConfirmClaim}
                />
            )}
        </div>
    );
};

export default Storefront;
