
// Select Theme Button
let themeBtn = document.getElementById("themeBtn");

// Dark Mode Function
themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    // Change Icon
    if (document.body.classList.contains("dark-mode")) {
        themeBtn.innerHTML = "☀️";
    } else {
        themeBtn.innerHTML = "🌙";
    }

});
