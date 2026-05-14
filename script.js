function updateNavigation() {
  const navList = document.getElementById('navList');
  const user = localStorage.getItem('user');
  const isAdmin = sessionStorage.getItem('adminLoggedIn') === 'true';
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  if (!navList) return;

  let menuItems = `
    <li><a href="index.html" class="nav__link ${currentPage === 'index.html' ? 'active' : ''}">Главная</a></li>
    <li><a href="products.html" class="nav__link ${currentPage === 'products.html' ? 'active' : ''}">Альбомы</a></li>
  `;

  if (user || isAdmin) {
    menuItems += `<li><a href="account.html" class="nav__link ${currentPage === 'account.html' ? 'active' : ''}">Аккаунт</a></li>`;
  }

  if (isAdmin) {
    menuItems += `<li><a href="admin.html" class="nav__link ${currentPage === 'admin.html' ? 'active' : ''}">Админка</a></li>`;
  }

  if (!user && !isAdmin) {
    menuItems += `<li><a href="registration.html" class="nav__link ${currentPage === 'registration.html' ? 'active' : ''}">Войти</a></li>`;
  }

  navList.innerHTML = menuItems;
}

function initBurgerMenu() {
  const burger = document.getElementById('burger');
  const navList = document.getElementById('navList');
  if (burger && navList) {
    burger.addEventListener('click', () => {
      navList.classList.toggle('active');
      burger.classList.toggle('active');
    });
    document.querySelectorAll('.nav__link').forEach((link) => {
      link.addEventListener('click', () => {
        navList.classList.remove('active');
        burger.classList.remove('active');
      });
    });
  }
}

function initScrollAnimations() {
  const fadeElements = document.querySelectorAll('.fade-up');
  if (fadeElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 },
    );
    fadeElements.forEach((el) => observer.observe(el));
  }
}

function initReadMoreButton() {
  const btn = document.getElementById('readMore');
  const bioBox = document.getElementById('bioBox');
  if (btn && bioBox) {
    btn.addEventListener('click', () => {
      const expanded = bioBox.classList.contains('expanded');
      if (expanded) {
        bioBox.classList.remove('expanded');
        btn.innerHTML = '... развернуть полную биографию';
      } else {
        bioBox.classList.add('expanded');
        btn.innerHTML = 'свернуть';
      }
    });
  }
}

function saveInitialBioToStorage() {
  const savedBio = localStorage.getItem('bioText');
  if (!savedBio) {
    const bioContainer = document.getElementById('bioBox');
    if (bioContainer && bioContainer.innerHTML) {
      const bioHtml = bioContainer.innerHTML;
      localStorage.setItem('bioText', bioHtml);
      localStorage.setItem('initialBio', bioHtml);
    }
  }
}

function loadBioToIndex() {
  const savedBio = localStorage.getItem('bioText');
  const bioContainer = document.getElementById('bioBox');
  if (savedBio && bioContainer && savedBio.trim() !== '') {
    bioContainer.innerHTML = savedBio;
  }
}

const albumsFullData = {
  up2me: {
    id: 'up2me',
    title: 'Up 2 Më',
    year: '2021',
    img: 'image/up2me.jpg',
    tracks: [
      'Cmon',
      'Morning mudd',
      'Got rich',
      'Lët ya know',
      'Stayëd tha same',
      'Gët Busy',
      'Rokstar',
      'Trëndy way',
      'Swërved It',
      'Ya Ya',
      'U could tëll',
      'Factz',
      'Bak on ëm',
      'Hëy',
      'Turban',
      'Twizzy Rich',
      'Told ya',
      'Monëy so big',
      'Dëserve it',
      'Kant changë',
      'Callin më',
      'Lying 4 fun',
    ],
  },
  '2alive': {
    id: '2alive',
    title: '2 Alivë',
    year: '2022',
    img: 'image/2alive.jpg',
    tracks: [
      'Poppin',
      'Outsidë',
      'Rëal six',
      'Nvr again',
      'Luh gëek',
      'Rackz got më',
      'Doublë',
      'On tha linë',
      'Jus bëtter',
      'Jump',
      'Dnt lië',
      'Rollin',
      'Taliban',
      'Narcoticz',
      'Call më',
      'Kant dië',
      'Gëek high',
      'Luh m',
      'Smooktobër',
      'Still countin',
      'Big tonka',
      'Kant rëlax',
      'No commënt',
      '3G',
      'Nëw turban',
      'Hatër',
      'Way back',
      'Luv monëy',
      'Dub',
    ],
  },
  lyfe: {
    id: 'lyfe',
    title: 'Lyfe',
    year: '2022',
    img: 'image/lyfe.jpg',
    tracks: ['Flawlëss', 'Up off X', 'Out thë way', 'Wat it feel lykë', 'Got it all', "Can't stop it", 'Krank', 'Talk', 'Comë on', 'Systëm', 'Holy 1', 'Killin ëm'],
  },
  afterlyfe: {
    id: 'afterlyfe',
    title: 'AfterLyfe',
    year: '2023',
    img: 'image/AfterLyfe.jpg',
    tracks: [
      'No morë talk',
      'Shmunk',
      'Bëttr 0ff',
      'Rav3 p4rty',
      'Nun id change',
      'Woa...!',
      'Now',
      'Slamm',
      '7 nightz',
      'Mëan feen',
      'How it go',
      'Sum 2 do',
      'Back up',
      'Split',
      'Bad bënd / DëMON',
      'Hëavyweight',
      'Watch',
      'Shhhh',
      'Back homë',
      'Type monëy',
      'Dëmon tied',
      'Mysëlf',
    ],
  },
};

let currentPageProducts = 1;
let filteredAlbums = [...Object.values(albumsFullData)];
let currentSearchQuery = '';
const itemsPerPage = 4;

function openAlbum(albumId) {
  localStorage.setItem('selectedAlbum', albumId);
  window.location.href = 'album.html';
}

function getMatchedTrack(album, query) {
  if (!query) return null;
  const matched = album.tracks.find((track) => track.toLowerCase().includes(query.toLowerCase()));
  return matched || null;
}

function renderAlbums() {
  const start = (currentPageProducts - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const pageAlbums = filteredAlbums.slice(start, end);
  const grid = document.getElementById('albumsGrid');
  const hint = document.getElementById('searchHint');

  if (!grid) return;

  if (currentSearchQuery) {
    const matchCount = filteredAlbums.length;
    if (matchCount === 0) {
      hint.innerHTML = `По запросу "${currentSearchQuery}" ничего не найдено`;
    } else {
      hint.innerHTML = `Найдено ${matchCount} альбом${matchCount === 1 ? '' : 'ов'}`;
    }
  } else {
    if (hint) hint.innerHTML = '';
  }

  if (pageAlbums.length === 0) {
    grid.innerHTML = '<div class="no-results">Ничего не найдено</div>';
    return;
  }

  grid.innerHTML = pageAlbums
    .map((album) => {
      const matchedTrack = getMatchedTrack(album, currentSearchQuery);
      return `
      <div class="product-card" onclick="openAlbum('${album.id}')">
        <div class="product-card__image">
          <img src="${album.img}" alt="${album.title}" onerror="this.style.display='none'; this.parentElement.innerHTML='<span style=color:#ffffff;font-size:3rem;font-weight:700>${album.title.slice(0, 6)}</span>'">
        </div>
        <h3 class="product-card__title">${album.title}</h3>
        <p class="product-card__year">${album.year}</p>
        ${matchedTrack ? `<p class="product-card__subtitle"> Найдено: ${matchedTrack}</p>` : ''}
      </div>
    `;
    })
    .join('');

  renderPagination();
}

function renderPagination() {
  const totalPages = Math.ceil(filteredAlbums.length / itemsPerPage);
  const paginationDiv = document.getElementById('pagination');
  if (!paginationDiv) return;

  if (totalPages <= 1) {
    paginationDiv.innerHTML = '';
    return;
  }

  paginationDiv.innerHTML = `
    <button class="page-btn" id="prevPage" ${currentPageProducts === 1 ? 'disabled' : ''}>← Назад</button>
    <span class="page-info">${currentPageProducts} / ${totalPages}</span>
    <button class="page-btn" id="nextPage" ${currentPageProducts === totalPages ? 'disabled' : ''}>Вперед →</button>
  `;

  document.getElementById('prevPage')?.addEventListener('click', () => {
    if (currentPageProducts > 1) {
      currentPageProducts--;
      renderAlbums();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
  document.getElementById('nextPage')?.addEventListener('click', () => {
    if (currentPageProducts < totalPages) {
      currentPageProducts++;
      renderAlbums();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}

function filterAlbums() {
  const query = currentSearchQuery.trim().toLowerCase();
  const allAlbums = Object.values(albumsFullData);
  if (!query) {
    filteredAlbums = [...allAlbums];
  } else {
    filteredAlbums = allAlbums.filter((album) => album.title.toLowerCase().includes(query) || album.tracks.some((track) => track.toLowerCase().includes(query)));
  }
  currentPageProducts = 1;
  renderAlbums();
}

function initProductsPage() {
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value;
      filterAlbums();
    });
    renderAlbums();
  }
}

const albumsDataAlbum = {
  up2me: {
    title: 'Up 2 Më',
    year: '2021',
    cover: 'image/up2me.jpg',
    video: 'image/up2me.mp4',
    tracks: [
      { name: 'Cmon', duration: '2:50' },
      { name: 'Morning mudd', duration: '2:45' },
      { name: 'Got rich', duration: '3:10' },
      { name: 'Lët ya know', duration: '2:55' },
      { name: 'Stayëd tha same', duration: '3:00' },
      { name: 'Gët Busy', duration: '2:50' },
      { name: 'Rokstar', duration: '2:48' },
      { name: 'Trëndy way (Ft. SeptembersRich)', duration: '3:05' },
      { name: 'Swërved It', duration: '2:52' },
      { name: 'Ya Ya', duration: '2:40' },
      { name: 'U could tëll', duration: '2:58' },
      { name: 'Factz', duration: '2:35' },
      { name: 'Bak on ëm', duration: '2:42' },
      { name: 'Hëy', duration: '2:38' },
      { name: 'Turban', duration: '2:48' },
      { name: 'Twizzy Rich', duration: '2:55' },
      { name: 'Told ya', duration: '2:47' },
      { name: 'Monëy so big', duration: '3:15' },
      { name: 'Dëserve it', duration: '2:50' },
      { name: 'Kant changë', duration: '2:38' },
      { name: 'Callin më', duration: '2:42' },
      { name: 'Lying 4 fun', duration: '2:38' },
    ],
  },
  '2alive': {
    title: '2 Alivë (Geëk Pack)',
    year: '2022',
    cover: 'image/2alive.jpg',
    video: 'image/2alive.mp4',
    tracks: [
      { name: 'Poppin', duration: '2:55' },
      { name: 'Outsidë (Ft. Young Thug)', duration: '3:30' },
      { name: 'Rëal six', duration: '2:48' },
      { name: 'Nvr again', duration: '3:20' },
      { name: 'Luh gëek', duration: '2:35' },
      { name: 'Rackz got më (Ft. Gunna)', duration: '3:15' },
      { name: 'Doublë', duration: '2:50' },
      { name: 'On tha linë', duration: '3:05' },
      { name: 'Jus bëtter', duration: '2:45' },
      { name: 'Jump', duration: '2:30' },
      { name: 'Dnt lië', duration: '2:38' },
      { name: 'Rollin', duration: '2:55' },
      { name: 'Taliban', duration: '2:48' },
      { name: 'Narcoticz (Ft. Yung Kayo)', duration: '2:52' },
      { name: 'Call më', duration: '2:35' },
      { name: 'Kant dië', duration: '2:42' },
      { name: 'Gëek high (Ft. Ken Carson)', duration: '3:00' },
      { name: 'Luh m (Ft. SeptembersRich)', duration: '2:38' },
      { name: 'Smooktobër', duration: '2:45' },
      { name: 'Still countin', duration: '2:50' },
      { name: 'Big tonka (Ft. Lil Uzi Vert)', duration: '3:05' },
      { name: 'Kant rëlax', duration: '2:40' },
      { name: 'No commënt', duration: '2:48' },
      { name: '3G (Ft. Lil Uzi Vert)', duration: '2:55' },
      { name: 'Nëw turban', duration: '2:52' },
      { name: 'Hatër', duration: '2:38' },
      { name: 'Way back', duration: '2:42' },
      { name: 'Luv monëy (with Lancey Foux)', duration: '3:00' },
      { name: 'Dub', duration: '2:35' },
    ],
  },
  lyfe: {
    title: 'Lyfe',
    year: '2022',
    cover: 'image/lyfe.jpg',
    video: 'image/lyfe.mp4',
    tracks: [
      { name: 'Flawlëss (Ft. Lil Uzi Vert)', duration: '3:15' },
      { name: 'Up off X', duration: '2:48' },
      { name: 'Out thë way', duration: '2:55' },
      { name: 'Wat it feel lykë', duration: '3:15' },
      { name: 'Got it all', duration: '2:45' },
      { name: "Can't stop it", duration: '2:50' },
      { name: 'Krank', duration: '2:40' },
      { name: 'Talk', duration: '2:58' },
      { name: 'Comë on', duration: '2:38' },
      { name: 'Systëm', duration: '2:52' },
      { name: 'Holy 1', duration: '3:08' },
      { name: 'Killin ëm', duration: '2:42' },
    ],
  },
  afterlyfe: {
    title: 'AfterLyfe',
    year: '2023',
    cover: 'image/AfterLyfe.jpg',
    video: 'image/AfterLyfe.mp4',
    tracks: [
      { name: 'No morë talk', duration: '3:00' },
      { name: 'Shmunk (Ft. YoungBoy Never Broke Again)', duration: '3:15' },
      { name: 'Bëttr 0ff', duration: '2:55' },
      { name: 'Rav3 p4rty', duration: '2:48' },
      { name: 'Nun id change', duration: '3:10' },
      { name: 'Woa...!', duration: '2:42' },
      { name: 'Now', duration: '2:50' },
      { name: 'Slamm', duration: '2:40' },
      { name: '7 nightz', duration: '2:45' },
      { name: 'Mëan feen', duration: '2:52' },
      { name: 'How it go', duration: '2:58' },
      { name: 'Sum 2 do', duration: '2:38' },
      { name: 'Back up', duration: '2:35' },
      { name: 'Split', duration: '2:55' },
      { name: 'Bad bënd / DëMON', duration: '3:20' },
      { name: 'Hëavyweight', duration: '2:30' },
      { name: 'Watch', duration: '2:42' },
      { name: 'Shhhh', duration: '2:45' },
      { name: 'Back homë', duration: '2:50' },
      { name: 'Type monëy', duration: '2:55' },
      { name: 'Dëmon tied', duration: '2:40' },
      { name: 'Mysëlf', duration: '2:48' },
    ],
  },
};

function initAlbumPage() {
  let currentAlbum = localStorage.getItem('selectedAlbum') || '2alive';
  let albumKey = currentAlbum;
  if (!albumsDataAlbum[albumKey]) {
    albumKey = albumsDataAlbum[currentAlbum.toLowerCase()] ? currentAlbum.toLowerCase() : '2alive';
  }
  const album = albumsDataAlbum[albumKey];

  const videoSource = document.getElementById('videoSource');
  const bgVideo = document.getElementById('bgVideo');
  if (album && album.video && videoSource && bgVideo) {
    videoSource.src = album.video;
    bgVideo.load();
    bgVideo.play().catch((e) => console.log('Автовоспроизведение заблокировано', e));
  }

  const coverImg = document.getElementById('albumCoverImg');
  if (coverImg && album) {
    coverImg.src = album.cover;
    coverImg.alt = album.title;
    coverImg.style.display = 'block';
  }
  if (album) {
    const titleEl = document.getElementById('albumTitle');
    const yearEl = document.getElementById('albumYear');
    if (titleEl) titleEl.textContent = album.title;
    if (yearEl) yearEl.textContent = album.year;
  }

  const trackList = document.getElementById('trackList');
  if (trackList && album) {
    trackList.innerHTML = '';
    album.tracks.forEach((track, index) => {
      const li = document.createElement('li');
      li.innerHTML = `<span class="track-name">${index + 1}. ${track.name}</span><span class="track-duration">${track.duration}</span>`;
      trackList.appendChild(li);
    });
  }
}

function initRegistrationPage() {
  const form = document.getElementById('regForm');
  if (!form) return;

  const usernameInput = document.getElementById('username');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const confirmInput = document.getElementById('confirmPassword');
  const termsCheckbox = document.getElementById('termsCheckbox');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const lengthError = document.getElementById('lengthError');
  const passError = document.getElementById('passError');
  const termsError = document.getElementById('termsError');
  const bar1 = document.getElementById('bar1');
  const bar2 = document.getElementById('bar2');
  const bar3 = document.getElementById('bar3');
  const strengthText = document.getElementById('strengthText');

  function validatePasswordStrength(password) {
    let strength = 0;
    if (password.length >= 6) strength++;
    if (password.length >= 8 && /[a-z]/.test(password) && /[0-9]/.test(password)) strength++;
    if (password.length >= 10 && /[a-z]/.test(password) && /[0-9]/.test(password) && /[!@#$%^&*]/.test(password)) strength++;
    const bars = [bar1, bar2, bar3];
    bars.forEach((bar, i) => {
      if (bar) {
        bar.className = 'strength-bar';
        if (i < strength) {
          if (strength === 1) bar.classList.add('weak');
          else if (strength === 2) bar.classList.add('medium');
          else if (strength === 3) bar.classList.add('strong');
        }
      }
    });
    if (strength === 0 && strengthText) strengthText.textContent = 'Сложность пароля';
    else if (strength === 1 && strengthText) strengthText.textContent = 'Слабый';
    else if (strength === 2 && strengthText) strengthText.textContent = 'Средний';
    else if (strengthText) strengthText.textContent = 'Сильный';
  }

  if (passwordInput) {
    passwordInput.addEventListener('input', function () {
      validatePasswordStrength(this.value);
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (nameError) nameError.classList.remove('visible');
    if (emailError) emailError.classList.remove('visible');
    if (lengthError) lengthError.classList.remove('visible');
    if (passError) passError.classList.remove('visible');
    if (termsError) termsError.classList.remove('visible');

    let isValid = true;

    const username = usernameInput ? usernameInput.value.trim() : '';
    if (username.length < 3 || username.length > 20) {
      if (nameError) nameError.classList.add('visible');
      isValid = false;
    }

    const email = emailInput ? emailInput.value.trim() : '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      if (emailError) emailError.classList.add('visible');
      isValid = false;
    }

    const password = passwordInput ? passwordInput.value : '';
    if (password.length < 6) {
      if (lengthError) lengthError.classList.add('visible');
      isValid = false;
    }

    const confirm = confirmInput ? confirmInput.value : '';
    if (password !== confirm) {
      if (passError) passError.classList.add('visible');
      isValid = false;
    }

    if (termsCheckbox && !termsCheckbox.checked) {
      if (termsError) termsError.classList.add('visible');
      isValid = false;
    }

    if (isValid) {
      if (!localStorage.getItem('registrationDate')) {
        localStorage.setItem('registrationDate', new Date().toLocaleDateString('ru-RU'));
      }
      localStorage.setItem('user', JSON.stringify({ username: username, email: email }));
      const successMsg = document.getElementById('successMessage');
      if (successMsg) successMsg.style.display = 'block';
      setTimeout(function () {
        window.location.href = 'account.html';
      }, 1500);
    }
  });

  const termsLink = document.getElementById('termsLink');
  if (termsLink) {
    termsLink.addEventListener('click', function (e) {
      e.preventDefault();
      alert('Продолжая регистрацию, вы соглашаетесь с обработкой ваших персональных данных.');
    });
  }
}

function initLoginPage() {
  const loginForm = document.getElementById('loginForm');
  if (!loginForm) return;

  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const emailError = document.getElementById('emailError');
  const passError = document.getElementById('passError');
  const successMsg = document.getElementById('successMessage');
  const errorMsg = document.getElementById('errorMessage');

  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    if (emailError) emailError.classList.remove('visible');
    if (passError) passError.classList.remove('visible');
    if (errorMsg) errorMsg.style.display = 'none';

    const login = emailInput ? emailInput.value.trim() : '';
    const password = passwordInput ? passwordInput.value.trim() : '';

    if (login === 'admin' && password === 'admin123') {
      sessionStorage.setItem('adminLoggedIn', 'true');
      if (successMsg) {
        successMsg.style.display = 'block';
        successMsg.textContent = 'Вход в админ-панель выполнен!';
      }
      setTimeout(() => {
        window.location.href = 'admin.html';
      }, 1000);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(login)) {
      if (emailError) emailError.classList.add('visible');
      return;
    }

    if (password === '') {
      if (passError) passError.classList.add('visible');
      return;
    }

    const storedUser = localStorage.getItem('user');

    if (storedUser) {
      const user = JSON.parse(storedUser);
      if (user.email === login) {
        if (successMsg) successMsg.style.display = 'block';
        setTimeout(() => {
          window.location.href = 'account.html';
        }, 1500);
      } else {
        if (errorMsg) errorMsg.style.display = 'block';
      }
    } else {
      if (errorMsg) errorMsg.style.display = 'block';
    }
  });
}

function initAccountPage() {
  const isAdmin = sessionStorage.getItem('adminLoggedIn') === 'true';

  if (isAdmin) {
    const userNameEl = document.getElementById('userName');
    const userEmailEl = document.getElementById('userEmail');
    const profileUsername = document.getElementById('profileUsername');
    const profileEmail = document.getElementById('profileEmail');
    const avatarContainer = document.getElementById('avatarContainer');
    const memberSince = document.getElementById('memberSince');

    if (userNameEl) userNameEl.textContent = 'Admin';
    if (userEmailEl) userEmailEl.textContent = 'admin@yeat-fan.site';
    if (profileUsername) profileUsername.textContent = 'Admin';
    if (profileEmail) profileEmail.textContent = 'admin@yeat-fan.site';
    if (avatarContainer) avatarContainer.innerHTML = '<span id="avatarInitials">AD</span>';
    if (memberSince) memberSince.textContent = 'На сайте с 2024';

    const editInfoBtn = document.getElementById('editInfoBtn');
    if (editInfoBtn) editInfoBtn.style.display = 'none';

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.textContent = 'Выйти из админки';
      logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('adminLoggedIn');
        window.location.href = 'index.html';
      });
    }
    return;
  }

  const userData = localStorage.getItem('user');
  if (!userData) {
    window.location.href = 'registration.html';
    return;
  }

  const user = JSON.parse(userData);
  let username = user.username || 'Пользователь';
  let email = user.email || 'email@example.com';
  let savedAvatar = localStorage.getItem('user_avatar');

  function updateAvatarDisplay(username, avatarUrl) {
    const avatarContainer = document.getElementById('avatarContainer');
    if (!avatarContainer) return;
    if (avatarUrl && avatarUrl !== 'null') {
      avatarContainer.innerHTML = `<img src="${avatarUrl}" alt="avatar">`;
    } else {
      const firstLetter = username.charAt(0).toUpperCase();
      const secondLetter = username.charAt(1) ? username.charAt(1).toUpperCase() : username.charAt(0).toUpperCase();
      avatarContainer.innerHTML = `<span id="avatarInitials">${firstLetter}${secondLetter}</span>`;
    }
  }

  const userNameEl = document.getElementById('userName');
  const userEmailEl = document.getElementById('userEmail');
  const profileUsername = document.getElementById('profileUsername');
  const profileEmail = document.getElementById('profileEmail');

  if (userNameEl) userNameEl.textContent = username;
  if (userEmailEl) userEmailEl.textContent = email;
  if (profileUsername) profileUsername.textContent = username;
  if (profileEmail) profileEmail.textContent = email;
  updateAvatarDisplay(username, savedAvatar);

  let registrationDate = localStorage.getItem('registrationDate');
  if (!registrationDate) {
    registrationDate = new Date().toLocaleDateString('ru-RU');
    localStorage.setItem('registrationDate', registrationDate);
  }
  const memberSince = document.getElementById('memberSince');
  if (memberSince) memberSince.textContent = 'На сайте с ' + registrationDate;

  const editInfoBtn = document.getElementById('editInfoBtn');
  const editUsernameField = document.getElementById('editUsernameField');
  const editEmailField = document.getElementById('editEmailField');
  const newUsername = document.getElementById('newUsername');
  const newEmail = document.getElementById('newEmail');

  if (editInfoBtn) {
    editInfoBtn.addEventListener('click', () => {
      const isVisible = editUsernameField && editUsernameField.style.display === 'block';
      if (editUsernameField) editUsernameField.style.display = isVisible ? 'none' : 'block';
      if (editEmailField) editEmailField.style.display = isVisible ? 'none' : 'block';
      if (newUsername) newUsername.value = username;
      if (newEmail) newEmail.value = email;
    });
  }

  const saveUsernameBtn = document.getElementById('saveUsernameBtn');
  if (saveUsernameBtn) {
    saveUsernameBtn.addEventListener('click', () => {
      const newName = newUsername ? newUsername.value.trim() : '';
      if (newName.length >= 3 && newName.length <= 20) {
        username = newName;
        const updatedUser = { username: username, email: email };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        if (userNameEl) userNameEl.textContent = username;
        if (profileUsername) profileUsername.textContent = username;
        updateAvatarDisplay(username, localStorage.getItem('user_avatar'));
        if (editUsernameField) editUsernameField.style.display = 'none';
      } else {
        alert('Имя должно содержать от 3 до 20 символов');
      }
    });
  }

  const cancelUsernameBtn = document.getElementById('cancelUsernameBtn');
  if (cancelUsernameBtn) {
    cancelUsernameBtn.addEventListener('click', () => {
      if (editUsernameField) editUsernameField.style.display = 'none';
    });
  }

  const saveEmailBtn = document.getElementById('saveEmailBtn');
  if (saveEmailBtn) {
    saveEmailBtn.addEventListener('click', () => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const newMail = newEmail ? newEmail.value.trim() : '';
      if (emailRegex.test(newMail)) {
        email = newMail;
        const updatedUser = { username: username, email: email };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        if (userEmailEl) userEmailEl.textContent = email;
        if (profileEmail) profileEmail.textContent = email;
        if (editEmailField) editEmailField.style.display = 'none';
      } else {
        alert('Введите корректный email');
      }
    });
  }

  const cancelEmailBtn = document.getElementById('cancelEmailBtn');
  if (cancelEmailBtn) {
    cancelEmailBtn.addEventListener('click', () => {
      if (editEmailField) editEmailField.style.display = 'none';
    });
  }

  const editAvatarBtn = document.getElementById('editAvatarBtn');
  const avatarInput = document.getElementById('avatarInput');
  if (editAvatarBtn && avatarInput) {
    editAvatarBtn.addEventListener('click', () => {
      avatarInput.click();
    });
    avatarInput.addEventListener('change', (event) => {
      const file = event.target.files[0];
      if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const avatarUrl = e.target.result;
          localStorage.setItem('user_avatar', avatarUrl);
          updateAvatarDisplay(username, avatarUrl);
        };
        reader.readAsDataURL(file);
      } else {
        alert('Пожалуйста, выберите изображение');
      }
    });
  }

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('user');
      window.location.href = 'index.html';
    });
  }
}

document.addEventListener('DOMContentLoaded', function () {
  const path = window.location.pathname;
  const page = path.split('/').pop() || 'index.html';

  updateNavigation();
  initBurgerMenu();

  if (page === 'index.html') {
    initScrollAnimations();
    initReadMoreButton();
    saveInitialBioToStorage();
    loadBioToIndex();
  } else if (page === 'products.html') {
    initProductsPage();
  } else if (page === 'album.html') {
    initAlbumPage();
  } else if (page === 'registration.html') {
    initRegistrationPage();
  } else if (page === 'vhod.html') {
    initLoginPage();
  } else if (page === 'account.html') {
    initAccountPage();
  }
});
