import type { PokemonCard, Claim } from '../types';

export const exportWinnersToCSV = (cards: PokemonCard[], getWinner: (id: string) => Claim | null) => {
    const closedCards = cards.filter(c => c.status === 'Closed');

    // Mapeamos los ganadores con sus cartas
    const winnings: { card: PokemonCard, winner: Claim }[] = [];
    closedCards.forEach(card => {
        const winner = getWinner(card.id);
        if (winner) {
            winnings.push({ card, winner });
        }
    });

    if (winnings.length === 0) {
        alert('No hay ganadores válidos para exportar.');
        return;
    }

    // Agrupamos por usuario (usaremos whatsapp como id único)
    const groupedWinnings: Record<string, { winnerName: string, whatsapp: string, username?: string, cards: PokemonCard[] }> = {};

    winnings.forEach(({ card, winner }) => {
        if (!groupedWinnings[winner.whatsapp]) {
            groupedWinnings[winner.whatsapp] = {
                winnerName: winner.name,
                whatsapp: winner.whatsapp,
                username: winner.username,
                cards: []
            };
        }
        groupedWinnings[winner.whatsapp].cards.push(card);
    });

    const headers = ['Nombre Ganador', 'Usuario', 'WhatsApp', 'Carta Ganada', 'Precio', 'Publicado por (Admin)', 'Total Cartas Usuario', 'Total Precio Usuario', 'Fecha'];

    const rows: string[] = [];
    let grandTotalCards = 0;
    let grandTotalPrice = 0;

    // Llenamos las filas
    Object.values(groupedWinnings).forEach(group => {
        const userTotalCards = group.cards.length;
        const userTotalPrice = group.cards.reduce((sum, card) => sum + card.price, 0);
        grandTotalCards += userTotalCards;
        grandTotalPrice += userTotalPrice;
        
        group.cards.forEach((card, index) => {
            const rowData = [
                group.winnerName,
                group.username || '',
                group.whatsapp,
                card.name,
                card.price.toString(),
                card.uploaded_by || 'Desconocido',
                index === 0 ? userTotalCards.toString() : '',
                index === 0 ? `$${userTotalPrice}` : '',
                new Date().toLocaleString()
            ];
            rows.push(rowData.map(val => `"${val.replace(/"/g, '""')}"`).join(','));
        });

        // Fila vacía para separar entre diferentes usuarios
        rows.push(',,,,,,,,');
    });

    // Fila final de resumen global
    rows.push(`,,,,,, "TOTAL CARTAS GLOBAL: ${grandTotalCards}", "TOTAL PRECIO GLOBAL: $${grandTotalPrice}",`);

    const csvContent = [headers.map(h => `"${h}"`).join(','), ...rows].join('\n');
    const blob = new Blob([new Uint8Array([0xEF, 0xBB, 0xBF]), csvContent], { type: 'text/csv;charset=utf-8;' }); // BOM for excel utf-8
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `ganadores_frikistore_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};
