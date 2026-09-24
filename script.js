const menuBtn = document.getElementById("menu-btn");
const sideMenu = document.getElementById("side-menu");
const closeBtn = document.getElementById("close-btn");
 const images = [
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2",
  "https://images.unsplash.com/photo-1556761175-b413da4baf72",
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72"
];
let currentIndex = 0;
 const image = document.getElementById("image")
 image.src = images[currentIndex];
 const prevBtn = document.getElementById("prev-btn");
 document.getElementById("next-btn").addEventListener("click", ()=>{
    currentIndex++;
    if(currentIndex >= images.length){
        currentIndex = 0
    }
 image.src = images[currentIndex];
 })
 prevBtn.addEventListener("click", ()=> {
    currentIndex--;
    if(currentIndex < 0){
        currentIndex = images.length - 1;
    }
 image.src = images[currentIndex];

 })
menuBtn.addEventListener("click", ()=>{
    sideMenu.classList.add("active");
})
closeBtn.addEventListener("click", ()=>{
    sideMenu.classList.remove("active")
})