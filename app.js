const recipes = [
  {
    name: "Пышные панкейки",
    time: "20 мин",
    likes: 124,
    pos: "0% 0%",
    category: "Завтраки",
  },
  {
    name: "Овощной салат",
    time: "15 мин",
    likes: 98,
    pos: "100% 0%",
    category: "Салаты",
  },
  {
    name: "Паста карбонара",
    time: "30 мин",
    likes: 210,
    pos: "0% 100%",
    category: "Обеды",
  },
  {
    name: "Курица терияки",
    time: "25 мин",
    likes: 176,
    pos: "100% 100%",
    category: "Ужины",
  },
  {
    name: "Борщ классический",
    time: "1 ч",
    likes: 142,
    pos: "20% 100%",
    category: "Супы",
  },
  {
    name: "Тыквенный суп",
    time: "40 мин",
    likes: 120,
    pos: "80% 100%",
    category: "Супы",
  },
];

const categories = [
  "Все рецепты",
  "Завтраки",
  "Обеды",
  "Ужины",
  "Десерты",
  "Салаты",
  "Супы",
  "Выпечка",
  "Напитки",
];

const state = {
  page: "home",
  category: "Все рецепты",
  query: "",
  menuOpen: false,
  favorites: new Set(),
  authMode: "login",
  authMessage: "",
  authPending: false,
  user: null,
};

const icons = {
  chef:
    '<path d="M6 13.5V21h12v-7.5"/><path d="M6.5 10a4 4 0 0 1 1.9-7.5A5 5 0 0 1 12 1a5 5 0 0 1 3.6 1.5A4 4 0 0 1 17.5 10H6.5Z"/><path d="M8 17h8"/>',
  heart:
    '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5 1.1-1.1a5.5 5.5 0 0 0 0-7.8Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5m6-6-6 6 6 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  settings:
    '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H3v-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/>',
  logout: '<path d="M10 17l5-5-5-5M15 12H3"/><path d="M14 3h6v18h-6"/>',
  utensils:
    '<path d="M7 2v7a3 3 0 0 0 6 0V2M10 2v20M18 2v8M18 6h3v16"/>',
  chevron: '<path d="m7 10 5 5 5-5"/>',
};

function icon(name, size = 20) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

function foodImage(position, extraClass = "") {
  return `<div class="food-image ${extraClass}" style="background-image:url('public/assets/dishes.png');background-position:${position}" role="img" aria-label="Фотография блюда"></div>`;
}

function navigate(page) {
  state.page = page;
  state.menuOpen = false;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function header() {
  return `
    <header class="header">
      <button class="logo" data-page="home">${icon("chef", 30)}<span>Cookly</span></button>
      <nav class="nav ${state.menuOpen ? "open" : ""}">
        <button class="${state.page === "recipes" ? "active" : ""}" data-page="recipes">Рецепты</button>
        <button class="${state.page === "categories" ? "active" : ""}" data-page="categories">Категории</button>
        <button class="${state.page === "favorites" ? "active" : ""}" data-page="favorites">Избранное</button>
        <button class="${state.page === "about" ? "active" : ""}" data-page="about">О нас</button>
      </nav>
      <div class="header-actions">
        <button class="icon-button" aria-label="Поиск" data-page="recipes">${icon("search")}</button>
        ${
          state.user
            ? '<button class="avatar mini" data-page="profile">Y</button>'
            : '<button class="primary small" data-page="auth">Войти</button>'
        }
        <button class="menu-button" data-action="menu" aria-label="Меню">${icon(state.menuOpen ? "close" : "menu")}</button>
      </div>
    </header>`;
}

function recipeCard(recipe) {
  const saved = state.favorites.has(recipe.name);
  return `
    <article class="recipe-card" data-page="detail">
      <div class="card-photo">
        ${foodImage(recipe.pos)}
        <button class="heart ${saved ? "saved" : ""}" data-favorite="${recipe.name}" aria-label="Добавить в избранное">
          ${icon("heart", 18)}
        </button>
      </div>
      <div class="card-copy">
        <h3>${recipe.name}</h3>
        <div class="card-meta">
          <span>${icon("clock", 14)}${recipe.time}</span>
          <span>${icon("heart", 14)}${recipe.likes}</span>
        </div>
      </div>
    </article>`;
}

function homePage() {
  return `
    <main>
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">Вкус начинается здесь</p>
          <h1>Готовьте<br>с удовольствием</h1>
          <p>Тысячи проверенных рецептов<br>на любой вкус</p>
          <button class="primary" data-page="recipes">Перейти к рецептам ${icon("arrowRight", 17)}</button>
        </div>
        <div class="hero-art">${foodImage("0% 100%")}<span class="glow"></span></div>
      </section>
      <section class="section">
        <div class="section-heading">
          <h2>Популярные рецепты</h2>
          <button data-page="recipes">Смотреть все ${icon("arrowRight", 16)}</button>
        </div>
        <div class="recipe-grid home-grid">${recipes.slice(0, 4).map(recipeCard).join("")}</div>
      </section>
    </main>`;
}

function recipesPage() {
  const source =
    state.page === "favorites"
      ? recipes.filter((recipe) => state.favorites.has(recipe.name))
      : state.page === "categories" && state.category !== "Все рецепты"
        ? recipes.filter((recipe) => recipe.category === state.category)
        : recipes;
  const shown = source.filter((recipe) =>
    recipe.name.toLowerCase().includes(state.query.toLowerCase()),
  );

  if (state.page === "recipes") {
    return `
      <main class="recipes-page">
        <div class="page-title">
          <span>Коллекция Cookly</span>
          <h1>Все рецепты</h1>
          <p>Выбирайте блюдо, сохраняйте понравившееся и готовьте с удовольствием.</p>
        </div>
        <div class="filters">
          <label>${icon("search")}<input id="recipe-search" value="${state.query}" placeholder="Поиск по рецептам..."></label>
          <button class="select-button">По популярности ${icon("chevron", 16)}</button>
        </div>
        <div class="recipe-grid catalog-grid">${shown.map(recipeCard).join("")}</div>
      </main>`;
  }

  return `
    <main class="catalog">
      <aside class="sidebar">
        <h2>${state.page === "favorites" ? "Избранное" : "Категории"}</h2>
        ${
          state.page === "categories"
            ? categories
                .map(
                  (category) =>
                    `<button class="${state.category === category ? "selected" : ""}" data-category="${category}">${icon(category === "Салаты" ? "heart" : "utensils")}${category}</button>`,
                )
                .join("")
            : '<button class="selected">' +
              icon("heart") +
              "Сохранённые рецепты</button>"
        }
      </aside>
      <section class="catalog-content">
        ${
          state.page === "categories"
            ? `<div class="catalog-title"><span>Категория</span><h1>${state.category}</h1></div>`
            : ""
        }
        <div class="filters">
          <label>${icon("search")}<input id="recipe-search" value="${state.query}" placeholder="Поиск по рецептам..."></label>
          <button class="select-button">По популярности ${icon("chevron", 16)}</button>
        </div>
        ${
          shown.length
            ? `<div class="recipe-grid catalog-grid">${shown.map(recipeCard).join("")}</div>`
            : '<div class="empty-state"><h2>Здесь пока пусто</h2><p>Добавьте рецепты в избранное, нажав на сердечко.</p></div>'
        }
      </section>
    </main>`;
}

function authPage() {
  const isLogin = state.authMode === "login";
  return `
    <main class="auth-page">
      <section class="auth-visual">
        ${foodImage("0% 100%")}
        <div class="auth-visual-copy">
          <span>${icon("chef", 34)}</span>
          <h1>Готовьте.<br>Сохраняйте.<br>Делитесь.</h1>
          <p>Войдите в Cookly, чтобы собрать собственную книгу любимых рецептов.</p>
        </div>
      </section>
      <section class="auth-panel">
        <div class="auth-box">
          <p class="eyebrow">Добро пожаловать</p>
          <h1>${isLogin ? "Войти в аккаунт" : "Создать аккаунт"}</h1>
          <p class="auth-intro">${isLogin ? "Продолжите с того места, где остановились." : "Сохраняйте рецепты и создавайте собственные подборки."}</p>
          <div class="auth-tabs">
            <button class="${isLogin ? "active" : ""}" data-auth-mode="login">Вход</button>
            <button class="${!isLogin ? "active" : ""}" data-auth-mode="register">Регистрация</button>
          </div>
          <form id="auth-form" data-mode="${state.authMode}" action="auth.php" method="post">
            ${
              isLogin
                ? ""
                : '<label>Имя пользователя<input name="name" type="text" minlength="2" placeholder="Ваше имя" required></label>'
            }
            <label>Email<input name="email" type="email" placeholder="name@example.com" required></label>
            <label>Пароль<input name="password" type="password" minlength="6" placeholder="Не менее 6 символов" required></label>
            ${
              isLogin
                ? '<div class="auth-options"><label><input name="remember" type="checkbox"> Запомнить меня</label><button type="button">Забыли пароль?</button></div>'
                : '<label>Повторите пароль<input name="password_confirm" type="password" minlength="6" placeholder="Повторите пароль" required></label>'
            }
            <input type="hidden" name="mode" value="${state.authMode}">
            <button class="primary auth-submit" type="submit" ${state.authPending ? "disabled" : ""}>${state.authPending ? "Подождите..." : isLogin ? "Войти" : "Зарегистрироваться"} ${icon("arrowRight", 17)}</button>
            <p class="auth-message" aria-live="polite">${state.authMessage}</p>
          </form>
          <button class="auth-back" data-page="home">${icon("arrowLeft", 16)}Вернуться на главную</button>
        </div>
      </section>
    </main>`;
}

function detailPage() {
  return `
    <main class="detail-page">
      <button class="back" data-page="recipes">${icon("arrowLeft", 18)}Назад к рецептам</button>
      <div class="detail-grid">
        ${foodImage("0% 100%", "detail-photo")}
        <article class="detail-copy">
          <h1>Паста карбонара</h1>
          <div class="detail-meta">
            <span>${icon("clock", 17)}30 мин</span>
            <span>Сложность: <b>Легко</b></span>
            <span>${icon("heart", 18)}210</span>
          </div>
          <h3>Ингредиенты:</h3>
          <ul>
            <li>Спагетти — 200 г</li><li>Бекон — 100 г</li><li>Яйца — 2 шт.</li>
            <li>Пармезан — 50 г</li><li>Чёрный перец — по вкусу</li><li>Соль — по вкусу</li>
          </ul>
          <button class="primary save-button" data-favorite="Паста карбонара">Добавить в избранное ${icon("heart", 17)}</button>
          <h3>Приготовление:</h3>
          <ol>
            <li>Отварите спагетти до состояния al dente.</li>
            <li>Обжарьте бекон до золотистой корочки.</li>
            <li>Взбейте яйца с сыром и перцем.</li>
            <li>Смешайте пасту с беконом и яичной смесью.</li>
          </ol>
        </article>
      </div>
    </main>`;
}

function profilePage() {
  if (!state.user) {
    return authPage();
  }

  const name = escapeHtml(state.user.name);
  const email = escapeHtml(state.user.email);
  const initial = escapeHtml(state.user.name.charAt(0).toUpperCase());

  return `
    <main class="profile-layout">
      <aside class="profile-sidebar">
        <div class="avatar">${initial}</div><strong>${name}</strong><small>Пользователь Cookly</small>
        <div class="profile-menu">
          <button class="selected">${icon("user", 19)}Мой профиль</button>
          <button data-page="favorites">${icon("heart", 19)}Избранное</button>
          <button>${icon("utensils", 19)}Мои рецепты</button>
          <button>${icon("settings", 19)}Настройки</button>
          <button data-action="logout">${icon("logout", 19)}Выйти</button>
        </div>
      </aside>
      <section class="profile-content">
        <h1>Мой профиль</h1>
        <div class="profile-top">
          <div class="info-card">
            <label>Имя пользователя<strong>${name}</strong></label>
            <label>Email<strong>${email}</strong></label>
            <button>Изменить данные</button>
          </div>
          <div class="stats-card">
            <div>${icon("chef")}<strong>42</strong><span>Рецепта в избранном</span></div>
            <div>${icon("heart")}<strong>12</strong><span>Ваших рецептов</span></div>
          </div>
        </div>
        <h2>Недавние просмотры</h2>
        <div class="recent-grid">
          ${recipes
            .slice(0, 4)
            .map(
              (recipe) =>
                `<button data-page="detail">${foodImage(recipe.pos)}</button>`,
            )
            .join("")}
        </div>
      </section>
    </main>`;
}

function aboutPage() {
  return `
    <main class="center-page">
      ${icon("chef", 64)}
      <h1>Готовим с любовью</h1>
      <p>Cookly собирает понятные, проверенные рецепты, чтобы каждый день на вашей кухне случалось что-то вкусное.</p>
    </main>`;
}

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = String(value);
  return element.innerHTML;
}

async function requestAuth(payload) {
  const response = await fetch("auth.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    credentials: "same-origin",
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Не удалось выполнить запрос.");
  }

  return data;
}

async function loadSession() {
  try {
    const response = await fetch("auth.php", {
      headers: { Accept: "application/json" },
      credentials: "same-origin",
    });
    if (!response.ok) return;
    const data = await response.json();
    state.user = data.user || null;
    render();
  } catch {
    // Статический preview не исполняет PHP; авторизация работает на PHP-сервере.
  }
}

function render() {
  let content = homePage();
  if (state.page === "recipes" || state.page === "favorites") content = recipesPage();
  if (state.page === "categories") content = recipesPage();
  if (state.page === "detail") content = detailPage();
  if (state.page === "profile") content = profilePage();
  if (state.page === "about") content = aboutPage();
  if (state.page === "auth") content = authPage();
  document.querySelector("#app").innerHTML =
    `<div class="app-shell">${header()}${content}</div>`;
}

document.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    event.stopPropagation();
    const name = favoriteButton.dataset.favorite;
    state.favorites.has(name)
      ? state.favorites.delete(name)
      : state.favorites.add(name);
    render();
    return;
  }

  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) {
    state.category = categoryButton.dataset.category;
    state.page = "categories";
    render();
    return;
  }

  const authModeButton = event.target.closest("[data-auth-mode]");
  if (authModeButton) {
    state.authMode = authModeButton.dataset.authMode;
    state.authMessage = "";
    render();
    return;
  }

  const menuButton = event.target.closest('[data-action="menu"]');
  if (menuButton) {
    state.menuOpen = !state.menuOpen;
    render();
    return;
  }

  const logoutButton = event.target.closest('[data-action="logout"]');
  if (logoutButton) {
    requestAuth({ mode: "logout" })
      .then(() => {
        state.user = null;
        navigate("home");
      })
      .catch((error) => {
        state.authMessage = error.message;
        navigate("auth");
      });
    return;
  }

  const pageButton = event.target.closest("[data-page]");
  if (pageButton) navigate(pageButton.dataset.page);
});

document.addEventListener("submit", async (event) => {
  if (event.target.id !== "auth-form") return;
  event.preventDefault();

  const data = new FormData(event.target);
  if (
    state.authMode === "register" &&
    data.get("password") !== data.get("password_confirm")
  ) {
    state.authMessage = "Пароли не совпадают.";
    render();
    return;
  }

  state.authPending = true;
  state.authMessage = "Проверяем данные...";
  render();

  try {
    const result = await requestAuth(Object.fromEntries(data.entries()));
    state.user = result.user;
    state.authMessage = "";
    navigate("profile");
  } catch (error) {
    state.authMessage = error.message;
    render();
  } finally {
    state.authPending = false;
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id !== "recipe-search") return;
  state.query = event.target.value;
  const cursor = event.target.selectionStart;
  render();
  const input = document.querySelector("#recipe-search");
  input.focus();
  input.setSelectionRange(cursor, cursor);
});

render();
loadSession();
