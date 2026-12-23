
const perfumes = [
  {
    name: "Sauvage Eau de Parfum",
    brand: "Dior",
    category: "Fresh",
    price: 115,
    notes: "Bergamot, Ambroxan, Vanilla",
    img: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Dior Homme Intense",
    brand: "Dior",
    category: "Woody",
    price: 120,
    notes: "Iris, Lavender, Vetiver",
    img: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Le Male Elixir",
    brand: "Jean Paul Gaultier",
    category: "Sweet",
    price: 110,
    notes: "Vanilla, Honey, Tobacco",
    img: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Spicebomb Extreme",
    brand: "Viktor & Rolf",
    category: "Sweet",
    price: 108,
    notes: "Vanilla, Black Pepper, Tobacco",
    img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Bleu de Chanel EDP",
    brand: "Chanel",
    category: "Fresh",
    price: 130,
    notes: "Grapefruit, Incense, Sandalwood",
    img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Acqua di Gio Parfum",
    brand: "Giorgio Armani",
    category: "Fresh",
    price: 112,
    notes: "Sea Notes, Bergamot, Incense",
    img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Ombre Leather",
    brand: "Tom Ford",
    category: "Woody",
    price: 165,
    notes: "Leather, Cardamom, Jasmine",
    img: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Hawas for Him",
    brand: "Rasasi",
    category: "Fresh",
    price: 65,
    notes: "Plum, Cinnamon, Ambergris",
    img: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Y Eau de Parfum",
    brand: "Yves Saint Laurent",
    category: "Fresh",
    price: 105,
    notes: "Apple, Sage, Tonka Bean",
    img: "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Stronger With You Intensely",
    brand: "Armani",
    category: "Sweet",
    price: 98,
    notes: "Toffee, Cinnamon, Vanilla",
    img: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Chergui",
    brand: "Serge Lutens",
    category: "Niche",
    price: 155,
    notes: "Tobacco, Honey, Hay, Amber",
    img: "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Black Afgano",
    brand: "Nasomatto",
    category: "Niche",
    price: 170,
    notes: "Oud, Incense, Coffee, Tobacco",
    img: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Alexandria II",
    brand: "Xerjoff",
    category: "Niche",
    price: 290,
    notes: "Oud, Rosewood, Vanilla, Lavender",
    img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Aventus",
    brand: "Creed",
    category: "Niche",
    price: 280,
    notes: "Pineapple, Birch, Musk",
    img: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Eros Flame",
    brand: "Versace",
    category: "Sweet",
    price: 85,
    notes: "Blood Orange, Pepper, Vanilla",
    img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Terre d'Hermes",
    brand: "Hermes",
    category: "Woody",
    price: 95,
    notes: "Orange, Flint, Vetiver",
    img: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=500&q=80"
  }
];

function showPage(pageId) {
  const sections = document.querySelectorAll(".page-section");
  const navLinks = document.querySelectorAll(".nav-link");

  sections.forEach(section => {
    section.classList.remove("active-page");
  });

  const target = document.getElementById(pageId);

  if (target) {
    target.classList.add("active-page");
  }

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("data-page") === pageId) {
      link.classList.add("active");
    }
  });
}

function displayPerfumes(list) {
  const grid = document.getElementById("perfumeGrid");
  grid.innerHTML = "";

  if (list.length === 0) {
    grid.innerHTML = '<p class="text-center text-muted my-4">No perfumes match your search.</p>';
    return;
  }

  list.forEach(perfume => {
    const col = document.createElement("div");
    col.className = "col-sm-6 col-md-4 col-lg-3";

    col.innerHTML = `
      <div class="perfume-card d-flex flex-column">
        <img src="${perfume.img}" alt="${perfume.name}">

        <div class="p-3 d-flex flex-column flex-grow-1">
          <span class="badge bg-dark align-self-start mb-2">${perfume.category}</span>

          <h6 class="fw-bold mb-1">${perfume.name}</h6>

          <p class="text-muted small mb-1">${perfume.brand}</p>

          <p class="small text-secondary mb-3">${perfume.notes}</p>

          <div class="mt-auto">
            <span class="fw-bold">&euro;${perfume.price}</span>
          </div>
        </div>
      </div>
    `;

    grid.appendChild(col);
  });
}

function filterPerfumes() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const category = document.getElementById("categoryFilter").value;
  const sort = document.getElementById("sortFilter").value;

  const filtered = perfumes.filter(p => {
    const matchesSearch =
      p.name.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query);

    const matchesCategory =
      category === "all" || p.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  }

  displayPerfumes(filtered);
}

document.addEventListener("DOMContentLoaded", () => {
  displayPerfumes(perfumes);

  const carouselEl = document.getElementById("perfumeCarousel");

  if (carouselEl && typeof bootstrap !== "undefined") {
    bootstrap.Carousel.getOrCreateInstance(carouselEl, {
      interval: 3000,
      ride: "carousel",
      pause: false
    });
  }

  document.querySelectorAll("[data-page]").forEach(el => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showPage(el.getAttribute("data-page"));
    });
  });

  document.getElementById("searchInput").addEventListener("input", filterPerfumes);
  document.getElementById("categoryFilter").addEventListener("change", filterPerfumes);
  document.getElementById("sortFilter").addEventListener("change", filterPerfumes);

  document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const feedback = document.getElementById("formFeedback");

    if (name === "" || email === "" || message === "") {
      feedback.textContent = "Please fill in your name, email, and message.";
      feedback.style.color = "#dc3545";
    } else if (!email.includes("@") || !email.includes(".")) {
      feedback.textContent = "Please enter a valid email address.";
      feedback.style.color = "#dc3545";
    } else {
      feedback.textContent = `Thanks, ${name}! Your message has been sent to Harmonious.`;
      feedback.style.color = "#198754";
      this.reset();
    }
  });
});

$(document).ready(function () {
  $(".nav-link").on("click", function () {
    $(".nav-link").css("font-weight", "normal");
    $(this).css("font-weight", "bold");
  });
});
