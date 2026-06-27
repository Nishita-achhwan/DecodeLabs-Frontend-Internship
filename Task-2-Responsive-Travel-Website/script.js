function toggleMenu() {
document
.getElementById("navLinks")
.classList.toggle("active");
}
const navLinks = document.getElementById("navLinks");

function toggleMenu(){
    navLinks.classList.toggle("active");
}

document.querySelectorAll(".nav-links a").forEach(link=>{
    link.addEventListener("click",()=>{
        navLinks.classList.remove("active");
    });
});