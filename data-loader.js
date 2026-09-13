// data-loader.js - Carrega dados do Firebase

async function loadSiteData() {
    try {
        // Carregar eventos
        const eventosSnapshot = await db.collection('eventos').orderBy('date').get();
        const eventosData = [];
        eventosSnapshot.forEach(doc => {
            eventosData.push(doc.data());
        });
        
        // Carregar galeria
        const galeriaSnapshot = await db.collection('galeria').orderBy('order').get();
        const galeriaData = [];
        galeriaSnapshot.forEach(doc => {
            galeriaData.push(doc.data());
        });
        
        // Carregar músicas
        const musicasSnapshot = await db.collection('musicas').get();
        const musicasData = [];
        musicasSnapshot.forEach(doc => {
            musicasData.push(doc.data());
        });
        
        return {
            eventos: eventosData,
            galeria: galeriaData,
            musicas: musicasData
        };
    } catch (error) {
        console.error('Erro ao carregar dados:', error);
        // Fallback para dados locais
        return {
            eventos: events,
            galeria: galleryItems,
            musicas: songs
        };
    }
}