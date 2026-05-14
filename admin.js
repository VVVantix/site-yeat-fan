// Данные для входа в админку
const ADMIN_CREDENTIALS = {
  login: 'admin',
  password: 'admin123',
};

// Проверка - залогинен ли админ
function checkAdminAuth() {
  if (sessionStorage.getItem('adminLoggedIn') === 'true') {
    document.getElementById('adminLoginForm').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'block';
    loadAdminData();
  }
}

// Вход в админку
function initAdminLogin() {
  const form = document.getElementById('adminLogin');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const login = document.getElementById('adminLoginInput').value;
    const password = document.getElementById('adminPasswordInput').value;
    const errorMsg = document.getElementById('adminError');

    if (login === ADMIN_CREDENTIALS.login && password === ADMIN_CREDENTIALS.password) {
      sessionStorage.setItem('adminLoggedIn', 'true');
      document.getElementById('adminLoginForm').style.display = 'none';
      document.getElementById('adminPanel').style.display = 'block';
      if (errorMsg) errorMsg.style.display = 'none';
      loadAdminData();
    } else {
      if (errorMsg) errorMsg.style.display = 'block';
    }
  });
}

// Выход из админки
function initAdminLogout() {
  const btn = document.getElementById('adminLogoutBtn');
  if (btn) {
    btn.addEventListener('click', function () {
      sessionStorage.removeItem('adminLoggedIn');
      document.getElementById('adminLoginForm').style.display = 'flex';
      document.getElementById('adminPanel').style.display = 'none';
    });
  }
}

// Загрузка всех данных в админку
function loadAdminData() {
  loadBioText();
  loadUsersStats();
  loadUsersTable();
  loadAlbumsTable();
  loadSiteSettings();

  const albumsCount = document.getElementById('albumsCount');
  if (albumsCount) {
    albumsCount.textContent = Object.keys(albumsFullData).length;
  }
}

// Загрузка биографии в текстовое поле
function loadBioText() {
  const bioTextarea = document.getElementById('bioText');
  if (!bioTextarea) return;

  // Пробуем взять биографию из localStorage
  let savedBio = localStorage.getItem('bioText');

  // Если в localStorage пусто, берем биографию с главной страницы через localStorage который сохранил script.js
  if (!savedBio || savedBio === '') {
    // Проверяем есть ли сохраненная биография от script.js
    const initialBio = localStorage.getItem('initialBio');
    if (initialBio) {
      savedBio = initialBio;
    }
  }

  // Если всё ещё пусто, ставим текст по умолчанию
  if (!savedBio || savedBio === '') {
    savedBio = 'Здесь будет биография Yeat. Отредактируйте её в админ-панели.';
  }

  bioTextarea.value = savedBio;
}

// Сохранение биографии
function initSaveBio() {
  const btn = document.getElementById('saveBioBtn');
  if (!btn) return;

  btn.addEventListener('click', function () {
    const bioText = document.getElementById('bioText').value;
    if (bioText) {
      localStorage.setItem('bioText', bioText);
      alert('Биография сохранена!');
      // Обновляем на главной странице при следующем заходе
    } else {
      alert('Биография не может быть пустой');
    }
  });
}

// Получение всех пользователей из localStorage
function getAllUsers() {
  const users = [];
  const currentUser = localStorage.getItem('user');
  if (currentUser) {
    try {
      const user = JSON.parse(currentUser);
      users.push({
        id: 'current',
        username: user.username,
        email: user.email,
        registrationDate: localStorage.getItem('registrationDate') || 'Неизвестно',
      });
    } catch (e) {}
  }
  return users;
}

// Загрузка статистики пользователей
function loadUsersStats() {
  const users = getAllUsers();
  const totalUsers = document.getElementById('totalUsers');
  if (totalUsers) totalUsers.textContent = users.length;
}

// Загрузка таблицы пользователей
function loadUsersTable(searchTerm = '') {
  let users = getAllUsers();
  if (searchTerm) {
    users = users.filter((u) => u.username.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase()));
  }
  const tbody = document.getElementById('usersTableBody');
  if (!tbody) return;

  if (users.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Нет пользователей</td></tr>';
    return;
  }

  tbody.innerHTML = users
    .map(
      (user, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${escapeHtml(user.username)}</td>
      <td>${escapeHtml(user.email)}</td>
      <td>${user.registrationDate}</td>
      <td><button class="btn-delete-user" onclick="deleteUser('${user.id}')">Удалить</button></td>
    </tr>
  `,
    )
    .join('');
}

// Удаление пользователя
function deleteUser(userId) {
  if (confirm('Удалить пользователя?')) {
    if (userId === 'current') {
      localStorage.removeItem('user');
      localStorage.removeItem('registrationDate');
      localStorage.removeItem('user_avatar');
    }
    loadUsersTable();
    loadUsersStats();
  }
}

// Загрузка таблицы альбомов
function loadAlbumsTable() {
  const albums = Object.values(albumsFullData);
  const tbody = document.getElementById('albumsTableBody');
  if (!tbody) return;

  tbody.innerHTML = albums
    .map(
      (album, index) => `
    <tr>
      <td>${index + 1}</td>
      <td class="album-thumb"><img src="${album.img}" onerror="this.style.display='none'"></td>
      <td>${album.title}</td>
      <td>${album.year}</td>
      <td>${album.tracks.length}</td>
      <td>
        <button class="btn-edit" onclick="editAlbum('${album.id}')">Ред.</button>
        <button class="btn-delete" onclick="deleteAlbum('${album.id}')">Удал.</button>
        </td>
    </tr>
  `,
    )
    .join('');
}

// Редактирование альбома
function editAlbum(albumId) {
  const album = albumsFullData[albumId];
  if (!album) return;

  document.getElementById('albumForm').style.display = 'block';
  document.getElementById('albumFormTitle').textContent = 'Редактировать альбом';
  document.getElementById('editAlbumId').value = albumId;
  document.getElementById('albumTitle').value = album.title;
  document.getElementById('albumYear').value = album.year;
  document.getElementById('albumImg').value = album.img;
  document.getElementById('albumTracks').value = album.tracks.join('\n');
  document.getElementById('albumForm').scrollIntoView({ behavior: 'smooth' });
}

// Добавление нового альбома
function initAddAlbum() {
  const btn = document.getElementById('addAlbumBtn');
  if (btn) {
    btn.addEventListener('click', function () {
      document.getElementById('albumForm').style.display = 'block';
      document.getElementById('albumFormTitle').textContent = 'Добавить альбом';
      document.getElementById('editAlbumId').value = '';
      document.getElementById('albumTitle').value = '';
      document.getElementById('albumYear').value = '';
      document.getElementById('albumImg').value = '';
      document.getElementById('albumTracks').value = '';
    });
  }
}

// Сохранение альбома
function initSaveAlbum() {
  const btn = document.getElementById('saveAlbumBtn');
  if (btn) {
    btn.addEventListener('click', function () {
      const editId = document.getElementById('editAlbumId').value;
      const title = document.getElementById('albumTitle').value;
      const year = document.getElementById('albumYear').value;
      const img = document.getElementById('albumImg').value;
      const tracksText = document.getElementById('albumTracks').value;
      const tracks = tracksText
        .split('\n')
        .map((t) => t.trim())
        .filter((t) => t);

      if (!title || !year || !img || tracks.length === 0) {
        alert('Заполните все поля');
        return;
      }

      const newAlbum = {
        id: editId || 'album' + Date.now(),
        title: title,
        year: year,
        img: img,
        tracks: tracks,
      };

      if (editId) {
        albumsFullData[editId] = newAlbum;
      } else {
        albumsFullData[newAlbum.id] = newAlbum;
      }

      localStorage.setItem('albumsData', JSON.stringify(albumsFullData));
      document.getElementById('albumForm').style.display = 'none';
      loadAlbumsTable();

      const albumsCount = document.getElementById('albumsCount');
      if (albumsCount) {
        albumsCount.textContent = Object.keys(albumsFullData).length;
      }
      alert('Альбом сохранен!');
    });
  }
}

// Отмена редактирования альбома
function initCancelAlbum() {
  const btn = document.getElementById('cancelAlbumBtn');
  if (btn) {
    btn.addEventListener('click', function () {
      document.getElementById('albumForm').style.display = 'none';
    });
  }
}

// Удаление альбома
function deleteAlbum(albumId) {
  if (confirm('Удалить альбом?')) {
    delete albumsFullData[albumId];
    localStorage.setItem('albumsData', JSON.stringify(albumsFullData));
    loadAlbumsTable();

    const albumsCount = document.getElementById('albumsCount');
    if (albumsCount) {
      albumsCount.textContent = Object.keys(albumsFullData).length;
    }
  }
}

// Загрузка настроек сайта
function loadSiteSettings() {
  const titleInput = document.getElementById('siteTitle');
  const emailInput = document.getElementById('adminEmail');
  if (titleInput && localStorage.getItem('siteTitle')) {
    titleInput.value = localStorage.getItem('siteTitle');
  }
  if (emailInput && localStorage.getItem('adminEmail')) {
    emailInput.value = localStorage.getItem('adminEmail');
  }
}

// Сохранение настроек
function initSaveSettings() {
  const btn = document.getElementById('saveSettingsBtn');
  if (btn) {
    btn.addEventListener('click', function () {
      const siteTitle = document.getElementById('siteTitle').value;
      const adminEmail = document.getElementById('adminEmail').value;
      localStorage.setItem('siteTitle', siteTitle);
      localStorage.setItem('adminEmail', adminEmail);
      alert('Настройки сохранены!');
    });
  }
}

// Очистка всех пользователей
function initClearUsers() {
  const btn = document.getElementById('clearAllUsersBtn');
  if (btn) {
    btn.addEventListener('click', function () {
      if (confirm('Удалить ВСЕХ пользователей?')) {
        localStorage.removeItem('user');
        localStorage.removeItem('registrationDate');
        localStorage.removeItem('user_avatar');
        loadUsersTable();
        loadUsersStats();
        alert('Все пользователи удалены');
      }
    });
  }
}

// Переключение вкладок
function initTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach((tab) => {
    tab.addEventListener('click', function () {
      const tabId = this.getAttribute('data-tab');
      tabs.forEach((t) => t.classList.remove('active'));
      this.classList.add('active');
      document.querySelectorAll('.tab-content').forEach((content) => content.classList.remove('active'));
      const activeTab = document.getElementById('tab' + tabId.charAt(0).toUpperCase() + tabId.slice(1));
      if (activeTab) activeTab.classList.add('active');
    });
  });
}

// Поиск пользователей
function initUserSearch() {
  const searchInput = document.getElementById('userSearch');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      loadUsersTable(this.value);
    });
  }
}

// Экранирование HTML символов
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Загрузка альбомов из localStorage
function loadAlbumsFromStorage() {
  const saved = localStorage.getItem('albumsData');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      Object.assign(albumsFullData, parsed);
    } catch (e) {}
  }
}

// Инициализация админ-панели
function initAdminPanel() {
  loadAlbumsFromStorage();
  checkAdminAuth();
  initAdminLogin();
  initAdminLogout();
  initSaveBio();
  initAddAlbum();
  initSaveAlbum();
  initCancelAlbum();
  initSaveSettings();
  initClearUsers();
  initTabs();
  initUserSearch();
}

// Запуск при загрузке страницы
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAdminPanel);
} else {
  initAdminPanel();
}
