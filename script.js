const themeToggle =  document.querySelector(".mode-toggle")

themeToggle.addEventListener("click", ()=>{
     document.body.classList.toggle("dark-theme");
    const isDark=document.body.classList.contains("dark-theme");
    themeToggle.textContent = isDark ? "🌑" : "🔆";

});


const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", () => {
    const isOpen= navbar.classList.toggle("active");
    menuToggle.textContent = isOpen ? "✕" : "☰";
});