
const games = [
  {
    title: "The Wandering Village",
    id: "1121640",
    category: "gestion survie",
    genre: "GESTION · SURVIE",
    description: "Construisez un village sur le dos d'une créature géante."
  },
  {
    title: "Against the Storm",
    id: "1336490",
    category: "gestion strategie",
    genre: "STRATÉGIE · GESTION",
    description: "Développez des colonies dans un monde hostile."
  },
  {
    title: "Northgard",
    id: "466560",
    category: "strategie exploration",
    genre: "STRATÉGIE · EXPLORATION",
    description: "Partez conquérir un mystérieux continent nordique."
  },
  {
    title: "Dorfromantik",
    id: "1455840",
    category: "gestion puzzle",
    genre: "GESTION · PUZZLE",
    description: "Construisez de magnifiques paysages avec des tuiles."
  },
  {
    title: "Timberborn",
    id: "1062090",
    category: "gestion survie construction",
    genre: "GESTION · SURVIE",
    description: "Construisez une civilisation de castors dans un monde asséché."
  },
  {
    title: "Oxygen Not Included",
    id: "457140",
    category: "gestion survie simulation",
    genre: "GESTION · SURVIE",
    description: "Gérez une colonie souterraine et assurez sa survie."
  },
  {
    title: "RimWorld",
    id: "294100",
    category: "gestion strategie survie",
    genre: "GESTION · SURVIE",
    description: "Construisez une colonie et gérez les histoires de ses habitants."
  },
  {
    title: "Cities: Skylines",
    id: "255710",
    category: "gestion construction simulation",
    genre: "GESTION · CONSTRUCTION",
    description: "Construisez et gérez votre propre ville."
  },
  {
    title: "Planet Zoo",
    id: "703080",
    category: "gestion construction simulation",
    genre: "GESTION · SIMULATION",
    description: "Créez un zoo et prenez soin de ses animaux."
  },
  {
    title: "Factorio",
    id: "427520",
    category: "strategie construction simulation",
    genre: "AUTOMATISATION · STRATÉGIE",
    description: "Construisez des usines toujours plus complexes."
  },
  {
    title: "Subnautica",
    id: "264710",
    category: "survie exploration aventure",
    genre: "SURVIE · EXPLORATION",
    description: "Explorez un océan extraterrestre rempli de mystères."
  },
  {
    title: "Valheim",
    id: "892970",
    category: "survie aventure exploration",
    genre: "SURVIE · AVENTURE",
    description: "Survivez dans un monde inspiré de la mythologie nordique."
  },
  {
    title: "Terraria",
    id: "105600",
    category: "aventure survie action",
    genre: "AVENTURE · SURVIE",
    description: "Explorez, construisez et affrontez de nombreux ennemis."
  },
  {
    title: "The Forest",
    id: "242760",
    category: "survie horreur aventure",
    genre: "SURVIE · HORREUR",
    description: "Tentez de survivre dans une forêt mystérieuse."
  },
  {
    title: "Hades",
    id: "1145360",
    category: "action aventure",
    genre: "ACTION · AVENTURE",
    description: "Combattez pour vous échapper des Enfers."
  },
  {
    title: "Hollow Knight",
    id: "367520",
    category: "action aventure exploration",
    genre: "ACTION · AVENTURE",
    description: "Explorez un immense royaume souterrain."
  },
  {
    title: "Ori and the Will of the Wisps",
    id: "1057090",
    category: "aventure exploration action",
    genre: "AVENTURE · EXPLORATION",
    description: "Partez dans une aventure magique et pleine d'émotions."
  },
  {
    title: "No Man's Sky",
    id: "275850",
    category: "exploration survie aventure",
    genre: "EXPLORATION · SURVIE",
    description: "Explorez un univers immense rempli de planètes."
  },
  {
    title: "Phasmophobia",
    id: "739630",
    category: "horreur simulation",
    genre: "HORREUR · COOPÉRATION",
    description: "Enquêtez sur des phénomènes paranormaux."
  },
  {
    title: "Lethal Company",
    id: "1966720",
    category: "horreur aventure",
    genre: "HORREUR · COOPÉRATION",
    description: "Explorez des installations abandonnées en équipe."
  },
  {
    title: "Little Nightmares",
    id: "424840",
    category: "horreur aventure",
    genre: "HORREUR · AVENTURE",
    description: "Échappez-vous d'un monde étrange et inquiétant."
  },
  {
    title: "Dead by Daylight",
    id: "381210",
    category: "horreur action",
    genre: "HORREUR · MULTIJOUEUR",
    description: "Un jeu multijoueur de poursuite et de survie."
  },
  {
    title: "Euro Truck Simulator 2",
    id: "227300",
    category: "simulation",
    genre: "SIMULATION",
    description: "Parcourez les routes européennes au volant de camions."
  },
  {
    title: "House Flipper 2",
    id: "1190970",
    category: "simulation construction",
    genre: "SIMULATION · CONSTRUCTION",
    description: "Rénovez des maisons et transformez des intérieurs."
  },
  {
    title: "Slime Rancher",
    id: "433340",
    category: "aventure simulation",
    genre: "AVENTURE · SIMULATION",
    description: "Élevez des créatures colorées sur une planète lointaine."
  },
  {
    title: "Satisfactory",
    id: "526870",
    category: "construction simulation exploration",
    genre: "CONSTRUCTION · EXPLORATION",
    description: "Construisez d'immenses usines sur une planète inconnue."
  },
  {
    title: "Civilization VI",
    id: "289070",
    category: "strategie gestion",
    genre: "STRATÉGIE · GESTION",
    description: "Bâtissez une civilisation et faites-la évoluer à travers les âges."
  },
  {
    title: "Age of Empires IV",
    id: "1466860",
    category: "strategie action",
    genre: "STRATÉGIE · HISTOIRE",
    description: "Dirigez une civilisation et remportez des batailles."
  },
  {
    title: "Frostpunk",
    id: "323190",
    category: "gestion strategie survie",
    genre: "GESTION · SURVIE",
    description: "Dirigez la dernière ville dans un monde glacé."
  },
  {
    title: "Don't Starve Together",
    id: "322330",
    category: "survie aventure",
    genre: "SURVIE · COOPÉRATION",
    description: "Survivez ensemble dans un monde étrange."
  }
];

// ÉLÉMENTS HTML

const searchInput = document.getElementById("gameSearch");
const gamesGrid = document.getElementById("gamesGrid");
const favoritesGrid = document.getElementById("favoritesGrid");
const topGamesGrid = document.getElementById("topGamesGrid");
const filters = document.querySelectorAll(".filter");

const modal = document.getElementById("gameModal");
const closeModal = document.getElementById("closeModal");

let selectedCategory = "all";
let savedFavorites = [];

try {
  savedFavorites = JSON.parse(
    localStorage.getItem("pixoraFavorites") || "[]"
  );
} catch {
  savedFavorites = [];
}

// CRÉATION DES CARTES

gamesGrid.innerHTML = games.map(game => `
  <article class="game" data-category="${game.category}">
    <button class="favorite" aria-label="Ajouter aux favoris">♡</button>

    <img
      src="https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${game.id}/header.jpg"
      alt="${game.title}"
      loading="lazy"
    >

    <div class="game-info">
      <span class="genre">${game.genre}</span>

      <div class="rating">
        <span class="star" data-value="1">★</span>
        <span class="star" data-value="2">★</span>
        <span class="star" data-value="3">★</span>
        <span class="star" data-value="4">★</span>
        <span class="star" data-value="5">★</span>
      </div>

      <h3>${game.title}</h3>
      <p>${game.description}</p>

      <a href="https://store.steampowered.com/app/${game.id}/" target="_blank">
        Découvrir le jeu →
      </a>
    </div>
  </article>
`).join("");

const originalCards = Array.from(
  gamesGrid.querySelectorAll(".game")
);

// RECHERCHE ET FILTRES

function updateGames() {
  const search = searchInput.value.toLowerCase();

  originalCards.forEach(card => {
    const title = card.querySelector("h3").textContent.toLowerCase();
    const description = card.querySelector("p").textContent.toLowerCase();
    const genre = card.querySelector(".genre").textContent.toLowerCase();
    const categories = card.dataset.category || "";

    const matchesSearch =
      title.includes(search) ||
      description.includes(search) ||
      genre.includes(search);

    const matchesCategory =
      selectedCategory === "all" ||
      categories.split(" ").includes(selectedCategory);

    card.style.display =
      matchesSearch && matchesCategory ? "" : "none";
  });
}

searchInput.addEventListener("input", updateGames);

filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(f => f.classList.remove("active"));
    button.classList.add("active");

    selectedCategory = button.dataset.filter;
    updateGames();
  });
});

// FENÊTRE DES JEUX

function openGameModal(card) {
  const image = card.querySelector("img");
  const title = card.querySelector("h3");
  const genre = card.querySelector(".genre");
  const description = card.querySelector(".game-info p");
  const link = card.querySelector(".game-info a");

  document.getElementById("modalImage").src = image.src;
  document.getElementById("modalTitle").textContent = title.textContent;
  document.getElementById("modalGenre").textContent = genre.textContent;
  document.getElementById("modalDescription").textContent = description.textContent;
  document.getElementById("modalLink").href = link.href;

  modal.style.display = "flex";
}

originalCards.forEach(card => {
  card.addEventListener("click", event => {
    if (event.target.closest("a, button")) return;
    openGameModal(card);
  });
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
});

// FAVORIS

function updateFavorites() {
  favoritesGrid.innerHTML = "";

  originalCards.forEach(card => {
    const title = card.querySelector("h3").textContent;
    const button = card.querySelector(".favorite");
    const isFavorite = savedFavorites.includes(title);

    button.classList.toggle("active", isFavorite);
    button.textContent = isFavorite ? "♥" : "♡";

    if (isFavorite) {
      const clone = card.cloneNode(true);
      const cloneButton = clone.querySelector(".favorite");

      cloneButton.addEventListener("click", event => {
        event.stopPropagation();
        toggleFavorite(title);
      });

      clone.addEventListener("click", event => {
        if (event.target.closest("a, button")) return;
        openGameModal(card);
      });

      favoritesGrid.appendChild(clone);
    }
  });

  localStorage.setItem(
    "pixoraFavorites",
    JSON.stringify(savedFavorites)
  );
}

function toggleFavorite(title) {
  if (savedFavorites.includes(title)) {
    savedFavorites = savedFavorites.filter(game => game !== title);
  } else {
    savedFavorites.push(title);
  }

  updateFavorites();
  updateTopGames();
}

originalCards.forEach(card => {
  card.querySelector(".favorite").addEventListener("click", event => {
    event.stopPropagation();

    const title = card.querySelector("h3").textContent;
    toggleFavorite(title);
  });
});

// NOTES SUR 5 ÉTOILES

originalCards.forEach(card => {
  const stars = card.querySelectorAll(".star");
  const title = card.querySelector("h3").textContent;

  const savedRating = Number(
    localStorage.getItem("rating_" + title) || 0
  );

  function displayRating(rating) {
    stars.forEach(star => {
      star.classList.toggle(
        "selected",
        Number(star.dataset.value) <= rating
      );
    });

    card.dataset.rating = rating;
  }

  displayRating(savedRating);

  stars.forEach(star => {
    star.addEventListener("click", event => {
      event.stopPropagation();

      const rating = Number(star.dataset.value);

      localStorage.setItem("rating_" + title, rating);

      displayRating(rating);
      updateTopGames();
    });
  });
});

// CLASSEMENT DES JEUX

function updateTopGames() {
  const sortedGames = [...originalCards].sort((a, b) => {
    const ratingA = Number(
      localStorage.getItem(
        "rating_" + a.querySelector("h3").textContent
      ) || 0
    );

    const ratingB = Number(
      localStorage.getItem(
        "rating_" + b.querySelector("h3").textContent
      ) || 0
    );

    return ratingB - ratingA;
  });

  topGamesGrid.innerHTML = "";

  sortedGames.forEach(game => {
    const title = game.querySelector("h3").textContent;

    const rating = Number(
      localStorage.getItem("rating_" + title) || 0
    );

    if (rating === 0) return;

    const clone = game.cloneNode(true);
    const favoriteButton = clone.querySelector(".favorite");

    favoriteButton.addEventListener("click", event => {
      event.stopPropagation();
      toggleFavorite(title);
    });

    clone.querySelectorAll(".star").forEach(star => {
      star.style.cursor = "default";
      star.replaceWith(star.cloneNode(true));
    });

    clone.addEventListener("click", event => {
      if (event.target.closest("a, button")) return;
      openGameModal(game);
    });

    topGamesGrid.appendChild(clone);
  });
}

// DÉMARRAGE

updateFavorites();
updateTopGames();
