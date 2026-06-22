// ===== DATOS =====
const players = [
    { name: "Lionel Messi", position: "Delantero", country: "🇦🇷", avatar: "🐐" },
    { name: "Cristiano Ronaldo", position: "Delantero", country: "🇵🇹", avatar: "🐐" },
    { name: "Vinícius Jr", position: "Extremo", country: "🇧🇷", avatar: "⚡" },
    { name: "Kylian Mbappé", position: "Delantero", country: "🇫🇷", avatar: "⚡" },
    { name: "Erling Haaland", position: "Delantero", country: "🇳🇴", avatar: "🦁" },
    { name: "Jude Bellingham", position: "Mediocampista", country: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", avatar: "🎯" },
    { name: "Pedri", position: "Mediocampista", country: "🇪🇸", avatar: "🧠" },
    { name: "Gavi", position: "Mediocampista", country: "🇪🇸", avatar: "💪" }
];

const matches = [
    { home: "Real Madrid", away: "Barcelona", score: "2 - 1", date: "Hoy 20:00" },
    { home: "Liverpool", away: "Arsenal", score: "3 - 3", date: "Mañana 16:00" },
    { home: "Bayern Múnich", away: "PSG", score: "1 - 0", date: "26 Jun 18:00" },
    { home: "Inter", away: "AC Milan", score: "2 - 2", date: "27 Jun 20:45" },
    { home: "Manchester City", away: "Chelsea", score: "4 - 1", date: "28 Jun 17:30" }
];

const standings = [
    { team: "Real Madrid", pj: 18, g: 14, e: 3, p: 1, pts: 45 },
    { team: "Barcelona", pj: 18, g: 13, e: 4, p: 1, pts: 43 },
    { team: "Atlético Madrid", pj: 18, g: 12, e: 3, p: 3, pts: 39 },
    { team: "Athletic Club", pj: 18, g: 10, e: 5, p: 3, pts: 35 },
    { team: "Real Sociedad", pj: 18, g: 9, e: 6, p: 3, pts: 33 },
    { team: "Betis", pj: 18, g: 8, e: 7, p: 3, pts: 31 }
];

// ===== RENDERIZAR JUGADORES =====
function renderPlayers() {
    const grid = document.getElementById('playersGrid');
    grid.innerHTML = players.map(p => `
        <div class="player-card">
            <div class="avatar">${p.avatar}</div>
            <div class="name">${p.name}</div>
            <div class="position">${p.position} ${p.country}</div>
        </div>
    `).join('');
}

// ===== RENDERIZAR PARTIDOS =====
function renderMatches() {
    const list = document.getElementById('matchesList');
    list.innerHTML = matches.map(m => `
        <div class="match-item">
            <div class="match-teams">
                <span>${m.home}</span>
                <span>vs</span>
                <span>${m.away}</span>
            </div>
            <div class="match-score">${m.score}</div>
            <div style="color: #666; font-size: 0.9rem;">${m.date}</div>
        </div>
    `).join('');
}

// ===== RENDERIZAR TABLA =====
function renderStandings() {
    const body = document.getElementById('standingsBody');
    body.innerHTML = standings.map((s, i) => `
        <tr>
            <td>${i + 1}</td>
            <td><strong>${s.team}</strong></td>
            <td>${s.pj}</td>
            <td>${s.g}</td>
            <td>${s.e}</td>
            <td>${s.p}</td>
            <td><strong>${s.pts}</strong></td>
        </tr>
    `).join('');
}

// ===== TABS =====
const tabs = document.querySelectorAll('.tab-btn');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Quitar active de todos
        tabs.forEach(t => t.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        
        // Activar el seleccionado
        tab.classList.add('active');
        const tabId = tab.dataset.tab;
        document.getElementById(tabId).classList.add('active');
    });
});

// ===== INICIALIZAR =====
renderPlayers();
renderMatches();
renderStandings();

console.log('⚽ Fútbol Total cargado correctamente');
