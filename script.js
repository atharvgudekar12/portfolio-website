document.getElementById("footer-year").textContent = new Date().getFullYear();


// go to top 

const topBtn = document.querySelector(".to-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 250) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});


// theme toggle 

const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        themeBtn.textContent = "🌙";
    } else {
        themeBtn.textContent = "☀️";
    }

});