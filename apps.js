document.querySelector(".year").innerHTML = new Date().getFullYear()

const menu_btn = document.querySelector(".menu-btn")
menu_btn.addEventListener('click', function show_nav(){
    document.querySelector("nav").classList.toggle("show-nav")
    menu_btn.classList.toggle("change-bg")
})