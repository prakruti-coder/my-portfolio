
// Theme Button
let themeBtn = document.getElementById("themeBtn");

// Load Saved Theme
let savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeBtn.innerHTML = "☀️";
}

// Dark Mode
themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.innerHTML = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        themeBtn.innerHTML = "🌙";
        localStorage.setItem("theme", "light");
    }
});

// Single Page Navigation
const sections = document.querySelectorAll("body > section");

function showSection(sectionId) {
    const target = document.getElementById(sectionId);

    if (!target || !target.matches("section")) {
        return;
    }

    sections.forEach(function (section) {
        section.classList.remove("active-page");
    });

    target.classList.add("active-page");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Handle Navbar and internal links
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
        const sectionId = link.getAttribute("href").substring(1);

        if (document.getElementById(sectionId)?.matches("section")) {
            event.preventDefault();

            showSection(sectionId);

            history.pushState(null, "", "#" + sectionId);
        }
    });
});

// Browser Back and Forward
window.addEventListener("popstate", function () {
    showSection(location.hash.substring(1) || "home");
});

// Open correct section on page load
const initialSection = location.hash.substring(1) || "home";
showSection(initialSection);
