let currentPage = 0;
const pages = document.querySelectorAll(".page");

function nextPage(){
  pages[currentPage].classList.remove("active");
  currentPage++;
  pages[currentPage].classList.add("active");
}

/* ❤️ Forgive Effect */
function forgiveEffect(){
  document.body.style.background = "linear-gradient(135deg,#ff9a9e,#fecfef,#fecfef)";
  for(let i=0;i<50;i++){
    createHeart();
  }
}

function createHeart(){
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML="💖";
  heart.style.left=Math.random()*window.innerWidth+"px";
  heart.style.bottom="0px";
  document.body.appendChild(heart);
  setTimeout(()=>heart.remove(),3000);
}

/* 😈 Running No Button */
window.addEventListener("DOMContentLoaded", function(){

  const noBtn = document.getElementById("noBtn");

  function moveButton(){
    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random()*maxX + "px";
    noBtn.style.top = Math.random()*maxY + "px";
  }

  noBtn.addEventListener("mouseover", moveButton);
  noBtn.addEventListener("touchstart", moveButton);

  /* Agar kisi tarah click ho gaya 😏 */
  noBtn.addEventListener("click", function(){
    document.body.style.background="#1e1e1e";
    for(let i=0;i<120;i++){
      const rain=document.createElement("div");
      rain.classList.add("rain");
      rain.style.left=Math.random()*window.innerWidth+"px";
      document.body.appendChild(rain);
      setTimeout(()=>rain.remove(),2000);
    }
  });

});
