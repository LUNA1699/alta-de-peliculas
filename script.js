// ----- Toggle Tema -----
const themeToggle = document.getElementById('themeToggle');
function setTheme(dark) {
    if (dark) {
        document.body.classList.add('dark');
        themeToggle.textContent = '☀';
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.remove('dark');
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
}
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') { setTheme(true); } else { setTheme(false); }
themeToggle.addEventListener('click', () => {
    document.body.classList.contains('dark') ? setTheme(false) : setTheme(true);
});

// ----- Formulario -----
const form = document.getElementById('movieForm');
const status = document.getElementById('status');
const moviesList = document.getElementById('movies');
const clearBtn = document.getElementById('clearBtn');
const closeBtn = document.getElementById('closeBtn');
const openBtn = document.getElementById('openBtn');
const card = document.querySelector('.card');
const startTitle = document.getElementById('startTitle');

function readMovies() {
    try { return JSON.parse(localStorage.getItem('movies') || '[]'); }
    catch { return []; }
}
function saveMovies(list) { localStorage.setItem('movies', JSON.stringify(list)); }

function render() {
    const list = readMovies();
    moviesList.innerHTML = '';
    if (list.length === 0) {
        moviesList.innerHTML = '<li class="tag">No hay películas guardadas.</li>';
        return;
    }
    list.forEach((m, i) => {
        const li = document.createElement('li');
        li.innerHTML = `<div>
        <strong>${escapeHtml(m.title)}</strong>
        <div class="tag">${m.genre ? escapeHtml(m.genre) + ' • ' : ''}${m.duration ? m.duration + ' min' : ''}</div>
      </div>
      <button style="border:none;background:none;cursor:pointer;color:#ef4444;font-size:18px">×</button>`;

        li.querySelector('button').addEventListener('click', () => {
            li.style.animation = 'fadeOut 0.3s forwards';
            setTimeout(() => {
                const arr = readMovies();
                arr.splice(i, 1);
                saveMovies(arr);
                render();
                status.textContent = 'Película eliminada';
                setTimeout(() => status.textContent = '', 1500);
            }, 280);
        });
        moviesList.appendChild(li);
    });
}

function escapeHtml(s = '') {
    return String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

// Guardar película
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = form.title.value.trim();
    const genre = form.genre.value.trim();
    const duration = form.duration.value.trim();

    if (!title) {
        status.textContent = 'El título es obligatorio';
        return;
    }

    const list = readMovies();
    list.unshift({ title, genre, duration });
    saveMovies(list);
    render();
    form.reset();
    status.textContent = 'Película guardada ✅';
    setTimeout(() => status.textContent = '', 1800);
});

// Limpiar formulario
clearBtn.addEventListener('click', () => {
    form.reset();
    status.textContent = 'Formulario limpio';
    setTimeout(() => status.textContent = '', 1200);
});

// Cerrar card y mostrar botón Iniciar y título
closeBtn.addEventListener('click', () => {
    card.style.display = 'none';
    openBtn.style.display = 'block';
    startTitle.style.display = 'block';
    status.textContent = 'Formulario cerrado';
    setTimeout(() => status.textContent = '', 1200);
});

// Abrir card y ocultar botón Iniciar y título
openBtn.addEventListener('click', () => {
    card.style.display = 'block';
    openBtn.style.display = 'none';
    startTitle.style.display = 'none';
    status.textContent = 'Formulario abierto';
    setTimeout(() => status.textContent = '', 1200);
});

document.addEventListener('DOMContentLoaded', render);
