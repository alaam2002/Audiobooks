const bar = document.querySelector(".bar");
const ul = document.querySelector("ul");
const close = document.querySelector(".close");
const darkMode = document.querySelector(".dark-mode");
const darkModeIcon = document.querySelector(".dark-mode i");
console.log(darkMode, darkModeIcon);
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const cards = document.querySelectorAll(".book-card");
const favoriteBtns = document.querySelectorAll(".favorite-btn");

function showUl() {
  ul.classList.remove("hidden");
  ul.classList.add("flex");
}

function hideUl() {
  ul.classList.add("hidden");
  ul.classList.remove("flex");
}

function toggleTheme() {
  document.documentElement.classList.toggle("dark");
  if (document.documentElement.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
  darkModeIcon.classList.toggle("fa-moon");
  darkModeIcon.classList.toggle("fa-sun");
}

if (
  localStorage.theme === "dark" ||
  (!("theme" in localStorage) &&
    window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
  document.documentElement.classList.add("dark");
  darkModeIcon.classList.toggle("fa-moon");
  darkModeIcon.classList.toggle("fa-sun");
}

bar.addEventListener("click", showUl);
close.addEventListener("click", hideUl);
darkMode.addEventListener("click", toggleTheme);
document.querySelector(".dark-mode").click()

const username = localStorage.getItem("username");

const welcomeUser = document.getElementById("welcomeUser");
const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");

if (username && welcomeUser && loginBtn && logoutBtn) {
  welcomeUser.innerHTML = ` ${username}`;
  loginBtn.classList.add("hidden");
  logoutBtn.classList.remove("hidden");
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("username");
    window.location.href = "website.html";
  });
}
// البحث
const searchMessage = document.getElementById("searchMessage");

function searchBooks() {

    const value = searchInput.value.toLowerCase().trim();
    let found = false;

    cards.forEach(card => {

        const title = (card.dataset.title || "").toLowerCase();
        const author = (card.dataset.author || "").toLowerCase();

        if (title.includes(value) || author.includes(value)) {
            card.style.display = "block";
            found = true;
        } else {
            card.style.display = "none";
        }

    });

    if (found) {
        searchMessage.classList.add("hidden");
    } else {
        searchMessage.classList.remove("hidden");
    }
}

searchBtn.addEventListener("click", searchBooks);

searchInput.addEventListener("keyup", function (e) {
    if (e.key === "Enter") {
        searchBooks();
    }
})
// favl
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
favoriteBtns.forEach((btn, index) => {
    const icon = btn.querySelector("i");
    if (favorites.includes(index)) {
        icon.classList.remove("fa-regular");
        icon.classList.add("fa-solid");
        icon.classList.add("text-red-500");
    }
    btn.addEventListener("click", () => {
        if (favorites.includes(index)) {
            favorites = favorites.filter(item => item !== index);
            icon.classList.remove("fa-solid", "text-red-500");
            icon.classList.add("fa-regular");
        } else {
            favorites.push(index);
            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid", "text-red-500");
        }
        localStorage.setItem("favorites", JSON.stringify(favorites));
    });
});
// /////////////////////////////////////
const ratings = document.querySelectorAll(".rating");

ratings.forEach((ratingBox, index) => {

    const stars = ratingBox.querySelectorAll(".star");

    stars.forEach((star) => {

        star.addEventListener("click", () => {

            const value = Number(star.dataset.rate);

            // امسح التقييم القديم
            stars.forEach(s => {
                s.classList.remove("fa-solid", "text-yellow-400");
                s.classList.add("fa-regular");
            });

            // لوّن النجوم
            for (let i = 0; i < value; i++) {
                stars[i].classList.remove("fa-regular");
                stars[i].classList.add("fa-solid", "text-yellow-400");
            }

            // حفظ التقييم
            localStorage.setItem("rating" + index, value);

        });

    });

    // قراءة التقييم المحفوظ
    const savedRate = localStorage.getItem("rating" + index);

    if (savedRate) {

        for (let i = 0; i < savedRate; i++) {
            stars[i].classList.remove("fa-regular");
            stars[i].classList.add("fa-solid", "text-yellow-400");
        }

    }

});