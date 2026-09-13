// admin-script.js

// Verificar autenticação
auth.onAuthStateChanged(user => {
    if (user) {
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('admin-panel').style.display = 'block';
        loadAllData();
    } else {
        document.getElementById('login-screen').style.display = 'flex';
        document.getElementById('admin-panel').style.display = 'none';
    }
});

// Login
document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorEl = document.getElementById('login-error');
    
    try {
        await auth.signInWithEmailAndPassword(email, password);
        errorEl.textContent = '';
    } catch (error) {
        errorEl.textContent = 'Email ou senha incorretos';
    }
});

// Logout
document.getElementById('logout-btn').addEventListener('click', () => {
    auth.signOut();
});

// Tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        btn.classList.add('active');
        document.getElementById(`${btn.dataset.tab}-tab`).classList.add('active');
    });
});

// Modal
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');

function openModal(content) {
    modalBody.innerHTML = content;
    modal.classList.add('active');
    lucide.createIcons();
}

function closeModal() {
    modal.classList.remove('active');
}

document.querySelector('.modal-close').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

// =========================================
// CARREGAR DADOS
// =========================================
async function loadAllData() {
    await loadEventos();
    await loadGaleria();
    await loadMusicas();
}

// =========================================
// EVENTOS
// =========================================
async function loadEventos() {
    const snapshot = await db.collection('eventos').orderBy('date').get();
    const list = document.getElementById('eventos-list');
    list.innerHTML = '';
    
    snapshot.forEach(doc => {
        const event = doc.data();
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <div class="item-info">
                <h3>${event.venue}</h3>
                <p>${event.day}/${event.month} - ${event.city} às ${event.time}</p>
            </div>
            <div class="item-actions">
                <button class="btn-edit" onclick="editEvento('${doc.id}')">Editar</button>
                <button class="btn-danger" onclick="deleteEvento('${doc.id}')">Excluir</button>
            </div>
        `;
        list.appendChild(card);
    });
}

document.getElementById('add-evento-btn').addEventListener('click', () => {
    openModal(`
        <form class="modal-form" id="evento-form">
            <h3>Novo Evento</h3>
            <div class="form-group">
                <label>Local</label>
                <input type="text" id="evento-venue" required>
            </div>
            <div class="form-group">
                <label>Dia</label>
                <input type="text" id="evento-day" required placeholder="06">
            </div>
            <div class="form-group">
                <label>Mês</label>
                <input type="text" id="evento-month" required placeholder="AGO">
            </div>
            <div class="form-group">
                <label>Cidade</label>
                <input type="text" id="evento-city" required placeholder="Piracicaba, SP">
            </div>
            <div class="form-group">
                <label>Horário</label>
                <input type="text" id="evento-time" required placeholder="20:00">
            </div>
            <div class="form-group">
                <label>Link do Google Maps</label>
                <input type="url" id="evento-link" required>
            </div>
            <button type="submit" class="btn-primary">Salvar</button>
        </form>
    `);
    
    document.getElementById('evento-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        await db.collection('eventos').add({
            venue: document.getElementById('evento-venue').value,
            day: document.getElementById('evento-day').value,
            month: document.getElementById('evento-month').value,
            city: document.getElementById('evento-city').value,
            time: document.getElementById('evento-time').value,
            link: document.getElementById('evento-link').value,
            date: new Date()
        });
        closeModal();
        loadEventos();
    });
});

window.editEvento = async (id) => {
    const doc = await db.collection('eventos').doc(id).get();
    const event = doc.data();
    
    openModal(`
        <form class="modal-form" id="evento-form">
            <h3>Editar Evento</h3>
            <div class="form-group">
                <label>Local</label>
                <input type="text" id="evento-venue" value="${event.venue}" required>
            </div>
            <div class="form-group">
                <label>Dia</label>
                <input type="text" id="evento-day" value="${event.day}" required>
            </div>
            <div class="form-group">
                <label>Mês</label>
                <input type="text" id="evento-month" value="${event.month}" required>
            </div>
            <div class="form-group">
                <label>Cidade</label>
                <input type="text" id="evento-city" value="${event.city}" required>
            </div>
            <div class="form-group">
                <label>Horário</label>
                <input type="text" id="evento-time" value="${event.time}" required>
            </div>
            <div class="form-group">
                <label>Link do Google Maps</label>
                <input type="url" id="evento-link" value="${event.link}" required>
            </div>
            <button type="submit" class="btn-primary">Atualizar</button>
        </form>
    `);
    
    document.getElementById('evento-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        await db.collection('eventos').doc(id).update({
            venue: document.getElementById('evento-venue').value,
            day: document.getElementById('evento-day').value,
            month: document.getElementById('evento-month').value,
            city: document.getElementById('evento-city').value,
            time: document.getElementById('evento-time').value,
            link: document.getElementById('evento-link').value
        });
        closeModal();
        loadEventos();
    });
};

window.deleteEvento = async (id) => {
    if (confirm('Tem certeza que deseja excluir este evento?')) {
        await db.collection('eventos').doc(id).delete();
        loadEventos();
    }
};

// =========================================
// GALERIA
// =========================================
async function loadGaleria() {
    const snapshot = await db.collection('galeria').orderBy('order').get();
    const list = document.getElementById('galeria-list');
    list.innerHTML = '';
    
    snapshot.forEach(doc => {
        const item = doc.data();
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <div class="item-info">
                <h3>${item.type === 'image' ? '📷 Imagem' : '🎥 Vídeo'}</h3>
                <p>${item.src}</p>
            </div>
            <div class="item-actions">
                <button class="btn-edit" onclick="editGaleria('${doc.id}')">Editar</button>
                <button class="btn-danger" onclick="deleteGaleria('${doc.id}')">Excluir</button>
            </div>
        `;
        list.appendChild(card);
    });
}

document.getElementById('add-media-btn').addEventListener('click', () => {
    openModal(`
        <form class="modal-form" id="galeria-form">
            <h3>Adicionar Mídia</h3>
            <div class="form-group">
                <label>Tipo</label>
                <select id="galeria-type" required>
                    <option value="image">Imagem</option>
                    <option value="video">Vídeo</option>
                </select>
            </div>
            <div class="form-group">
                <label>Caminho do arquivo</label>
                <input type="text" id="galeria-src" required placeholder="./img/Karina.jpeg">
            </div>
            <div class="form-group">
                <label>Ordem</label>
                <input type="number" id="galeria-order" required value="0">
            </div>
            <button type="submit" class="btn-primary">Salvar</button>
        </form>
    `);
    
    document.getElementById('galeria-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        await db.collection('galeria').add({
            type: document.getElementById('galeria-type').value,
            src: document.getElementById('galeria-src').value,
            order: parseInt(document.getElementById('galeria-order').value)
        });
        closeModal();
        loadGaleria();
    });
});

window.editGaleria = async (id) => {
    const doc = await db.collection('galeria').doc(id).get();
    const item = doc.data();
    
    openModal(`
        <form class="modal-form" id="galeria-form">
            <h3>Editar Mídia</h3>
            <div class="form-group">
                <label>Tipo</label>
                <select id="galeria-type" required>
                    <option value="image" ${item.type === 'image' ? 'selected' : ''}>Imagem</option>
                    <option value="video" ${item.type === 'video' ? 'selected' : ''}>Vídeo</option>
                </select>
            </div>
            <div class="form-group">
                <label>Caminho do arquivo</label>
                <input type="text" id="galeria-src" value="${item.src}" required>
            </div>
            <div class="form-group">
                <label>Ordem</label>
                <input type="number" id="galeria-order" value="${item.order}" required>
            </div>
            <button type="submit" class="btn-primary">Atualizar</button>
        </form>
    `);
    
    document.getElementById('galeria-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        await db.collection('galeria').doc(id).update({
            type: document.getElementById('galeria-type').value,
            src: document.getElementById('galeria-src').value,
            order: parseInt(document.getElementById('galeria-order').value)
        });
        closeModal();
        loadGaleria();
    });
};

window.deleteGaleria = async (id) => {
    if (confirm('Tem certeza que deseja excluir esta mídia?')) {
        await db.collection('galeria').doc(id).delete();
        loadGaleria();
    }
};

// =========================================
// MÚSICAS
// =========================================
async function loadMusicas() {
    const snapshot = await db.collection('musicas').get();
    const list = document.getElementById('musicas-list');
    list.innerHTML = '';
    
    snapshot.forEach(doc => {
        const song = doc.data();
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <div class="item-info">
                <h3>${song.title}</h3>
                <p>${song.artist}</p>
            </div>
            <div class="item-actions">
                <button class="btn-edit" onclick="editMusica('${doc.id}')">Editar</button>
                <button class="btn-danger" onclick="deleteMusica('${doc.id}')">Excluir</button>
            </div>
        `;
        list.appendChild(card);
    });
}

document.getElementById('add-musica-btn').addEventListener('click', () => {
    openModal(`
        <form class="modal-form" id="musica-form">
            <h3>Nova Música</h3>
            <div class="form-group">
                <label>Título</label>
                <input type="text" id="musica-title" required>
            </div>
            <div class="form-group">
                <label>Artista</label>
                <input type="text" id="musica-artist" required>
            </div>
            <div class="form-group">
                <label>Caminho da capa</label>
                <input type="text" id="musica-cover" required placeholder="./img/oi balde.png">
            </div>
            <div class="form-group">
                <label>Link do Spotify</label>
                <input type="url" id="musica-spotify" required>
            </div>
            <button type="submit" class="btn-primary">Salvar</button>
        </form>
    `);
    
    document.getElementById('musica-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        await db.collection('musicas').add({
            title: document.getElementById('musica-title').value,
            artist: document.getElementById('musica-artist').value,
            cover: document.getElementById('musica-cover').value,
            spotify: document.getElementById('musica-spotify').value
        });
        closeModal();
        loadMusicas();
    });
});

window.editMusica = async (id) => {
    const doc = await db.collection('musicas').doc(id).get();
    const song = doc.data();
    
    openModal(`
        <form class="modal-form" id="musica-form">
            <h3>Editar Música</h3>
            <div class="form-group">
                <label>Título</label>
                <input type="text" id="musica-title" value="${song.title}" required>
            </div>
            <div class="form-group">
                <label>Artista</label>
                <input type="text" id="musica-artist" value="${song.artist}" required>
            </div>
            <div class="form-group">
                <label>Caminho da capa</label>
                <input type="text" id="musica-cover" value="${song.cover}" required>
            </div>
            <div class="form-group">
                <label>Link do Spotify</label>
                <input type="url" id="musica-spotify" value="${song.spotify}" required>
            </div>
            <button type="submit" class="btn-primary">Atualizar</button>
        </form>
    `);
    
    document.getElementById('musica-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        await db.collection('musicas').doc(id).update({
            title: document.getElementById('musica-title').value,
            artist: document.getElementById('musica-artist').value,
            cover: document.getElementById('musica-cover').value,
            spotify: document.getElementById('musica-spotify').value
        });
        closeModal();
        loadMusicas();
    });
};

window.deleteMusica = async (id) => {
    if (confirm('Tem certeza que deseja excluir esta música?')) {
        await db.collection('musicas').doc(id).delete();
        loadMusicas();
    }
};

// Inicializar ícones
lucide.createIcons();