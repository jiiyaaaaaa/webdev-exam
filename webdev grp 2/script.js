let btn=document.querySelector(".close");
let card=document.querySelector("#i2");
const close= ()=>{
    card.classList.add("hidden");
    btn.classList.add("hidden");
}
btn.addEventListener("click", close);