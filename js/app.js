/* Main Application Logic */

document.addEventListener('DOMContentLoaded', () => {
    console.log('Polyglot app initialized');
    // 'languages' global variable is loaded from languages.js
    if (typeof languages !== 'undefined') {
        initApp();
    } else {
        console.error('Data not loaded');
    }
});

function initApp() {
    renderLanguages(languages);
    setupEventListeners();
}

function renderLanguages(data) {
    const grid = document.getElementById('languages-grid');
    if (!grid) return;

    grid.innerHTML = '';

    data.forEach((lang, index) => {
        const card = document.createElement('article');
        card.className = 'language-card';
        card.style.setProperty('--lang-color', lang.color);
        card.style.animationDelay = `${index * 100}ms`;

        card.innerHTML = `
            <div class="card-header">
                <span class="lang-ext">${lang.extension}</span>
                <span class="lang-year">${lang.year}</span>
            </div>
            <h2 class="lang-name">${lang.name}</h2>
            <p class="lang-desc-short">${lang.description.substring(0, 80)}...</p>
            <div class="card-footer">
                <button class="view-btn" data-id="${lang.id}">View Details_</button>
            </div>
        `;

        card.addEventListener('click', () => openModal(lang));
        grid.appendChild(card);
    });
}

function setupEventListeners() {
    const modal = document.getElementById('modal-overlay');
    const closeBtn = document.getElementById('close-modal');

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                closeModal();
            }
        });
    }
}

function openModal(lang) {
    const modal = document.getElementById('modal-overlay');
    const modalBody = document.getElementById('modal-body');

    // Set dynamic color variable for the modal
    modal.style.setProperty('--current-lang-color', lang.color);

    modalBody.innerHTML = `
        <div class="detail-header">
            <h2 class="detail-title">${lang.name}</h2>
            <div class="detail-meta">
                <span>Created by ${lang.creator} in ${lang.year}</span> • 
                <span>${lang.extension}</span>
            </div>
        </div>
        
        <div class="detail-section">
            <h3>Description</h3>
            <p>${lang.description}</p>
        </div>
        
        <div class="detail-section">
            <h3>Key Features</h3>
            <ul class="feature-list">
                ${lang.features.map(f => `<li class="feature-item">${f}</li>`).join('')}
            </ul>
        </div>
        
        <div class="detail-section">
            <h3>Hello World</h3>
            <div class="code-block" data-ext="${lang.extension}">
                <pre><code>${escapeHtml(lang.helloWorld)}</code></pre>
            </div>
        </div>
    `;

    console.log('Opening modal for', lang.name);
    modal.classList.remove('hidden');
}

function escapeHtml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function closeModal() {
    const modal = document.getElementById('modal-overlay');
    modal.classList.add('hidden');
}
