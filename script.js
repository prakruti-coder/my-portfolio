
// Select Theme Button
let themeBtn = document.getElementById("themeBtn");

// Load Saved Theme
let savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeBtn.innerHTML = "☀️";
}

// Dark Mode Function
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
