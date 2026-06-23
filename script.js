// Change this data to personalize the page.
const pageData = {
  brand: "LOVFLIX",
  movieTitle: "Maitriie & Rachit",
  year: "2026",
  duration: "Since 2024",
  tagline: "To my best friend, my partner my future husband the father of my children I love you thank you for always being there for me couldn't have been more grateful for your exsistence",
  heroImage: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1800&q=80",
  featuredImage: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1800&q=80",
  storyHeading: "Our Love Story",
  storyText: "To my best friend, my partner my future husband the father of my children I love you thank you for always being there for me couldn't have been more grateful for your exsistence",
  episodes: "4",
  seasons: "3",
  featuredTitle: "The Pilot",
  featuredText: "We faced challenges but chose each other. This is where our story truly began.",
  finalTitle: "Because the best gifts aren't bought, they're made.",
  finalMessage: "I made this little movie-style page just for you. Press play whenever you miss us.",
  contactEmail: "maitriie@example.com",
  memories: [
    {
      title: "The Pilot",
      text: "We faced challenges but chose each other.",
      image: "https://i.imgur.com/placeholder1.jpg"
    },
    {
      title: "Love Across Oceans",
      text: "Distance couldn't stop us.",
      image: "https://i.imgur.com/placeholder2.jpg"
    },
    {
      title: "Birthdays & Home",
      text: "Coming back for each other.",
      image: "https://i.imgur.com/placeholder3.jpg"
    },
    {
      title: "Home Away From Home",
      text: "Dancing, pizza, coffee, and dreaming together.",
      image: "https://i.imgur.com/placeholder4.jpg"
    }
  ],
  credits: [
    ["Starring", "Maitriie"],
    ["Also Starring", "Rachit"],
    ["Directed By", "Fate & Love"],
    ["Written By", "Every Moment Together"],
    ["Music By", "Our Song"],
    ["Best Scene", "Every Day With You"],
    ["Special Thanks", "Our Love & Laughter"],
    ["Produced By", "Love, Trust & Forever"],
    ["Coming Soon", "The Rest of Our Lives"]
  ],
  openingMessage: {
    title: "Our Story Begins",
    text: "To my best friend, my partner my future husband the father of my children I love you thank you for always being there for me couldn't have been more grateful for your exsistence"
  }
};

const $ = (selector) => document.querySelector(selector);

function applyData() {
  document.title = `${pageData.movieTitle} — Netflix Inspired`;
  document.documentElement.style.setProperty("--hero-image", `url("${pageData.heroImage}")`);
  document.documentElement.style.setProperty("--featured-image", `url("${pageData.featuredImage}")`);

  $(".brand").innerHTML = `${pageData.brand.slice(0, 3)}<span>${pageData.brand.slice(3)}</span>`;
  $("#movieTitle").textContent = pageData.movieTitle;
  $("#year").textContent = pageData.year;
  $("#duration").textContent = pageData.duration;
  $("#tagline").textContent = pageData.tagline;
  $("#storyHeading").textContent = pageData.storyHeading;
  $("#storyText").textContent = pageData.storyText;
  $("#episodes").textContent = pageData.episodes;
  $("#seasons").textContent = pageData.seasons;
  $("#featuredTitle").textContent = pageData.featuredTitle;
  $("#featuredText").textContent = pageData.featuredText;
  $("#finalTitle").textContent = pageData.finalTitle;
  $("#finalMessage").textContent = pageData.finalMessage;
  $("#contactLink").href = `mailto:${pageData.contactEmail}`;
  $("#modalTitle").textContent = pageData.openingMessage.title;
  $("#modalText").textContent = pageData.openingMessage.text;

  renderMemories(pageData.memories);
  renderCredits(pageData.credits);
}

function renderMemories(memories) {
  const row = $("#memoryRow");
  row.innerHTML = memories.map(memory => `
    <article class="memory">
      <img src="${memory.image}" alt="${memory.title}" loading="lazy">
      <div class="memory__caption">
        <h3>${memory.title}</h3>
        <p>${memory.text}</p>
      </div>
    </article>
  `).join("");
}

function renderCredits(credits) {
  $("#creditsRoll").innerHTML = credits.map(([role, name]) => `
    <div class="credit-group">
      <div class="credit-role">${role}</div>
      <div class="credit-name">${name}</div>
    </div>
  `).join("");
}

function shuffleMemories() {
  const shuffled = [...pageData.memories].sort(() => Math.random() - 0.5);
  renderMemories(shuffled);
}

$("#playBtn").addEventListener("click", () => {
  $("#modal").hidden = false;
});

$("#closeModal").addEventListener("click", () => {
  $("#modal").hidden = true;
});

$("#modal").addEventListener("click", (event) => {
  if (event.target.id === "modal") $("#modal").hidden = true;
});

$("#shuffleBtn").addEventListener("click", shuffleMemories);

$("#pauseCredits").addEventListener("click", () => {
  const credits = $("#creditsRoll");
  credits.classList.toggle("paused");
  $("#pauseCredits").textContent = credits.classList.contains("paused") ? "Resume" : "Pause";
});

applyData();
