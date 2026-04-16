// ...existing code...
console.log('main.js loaded'); // <-- test
// ...existing code...


const WHATSAPP_NUMBER = '212642611369';

function envoyerWhatsApp(nom, prix) {
    const message = `Bonjour, je souhaite acheter : ${nom} au prix ${prix} €`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', () => {
    // Boutons WhatsApp
    document.querySelectorAll('.produit .whatsapp-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const produit = this.closest('.produit');
            if (!produit) return;
            const nom = produit.querySelector('h3')?.textContent.trim() || 'Produit';
            const prix = produit.querySelector('.prix')?.textContent.replace('€', '').trim() || '0';
            envoyerWhatsApp(nom, prix);
        });
    });
});

