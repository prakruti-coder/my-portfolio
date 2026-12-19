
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

    // Hide all other sections
    sections.forEach(function (section) {
        section.classList.remove("active-page");
    });

    // Show selected section
    target.classList.add("active-page");

    // Active Navbar Highlight
    document.querySelectorAll(".nav-links a").forEach(function (link) {
        link.classList.remove("active-link");
    });

    const activeLink = document.querySelector(
        `.nav-links a[href="#${sectionId}"]`
    );

    if (activeLink) {
        activeLink.classList.add("active-link");
    }

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Handle Navbar and Internal Links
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

// Open Correct Section on Page Load
const initialSection = location.hash.substring(1) || "home";
showSection(initialSection);
