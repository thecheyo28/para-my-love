const card = document.getElementById("card");
const music = document.getElementById("music");

card.addEventListener("click", () => {
  card.classList.toggle("open");

  music.play().catch(()=>{});

  magicHearts();
});

/* Pétalos */

const petals = document.querySelector(".petals");

setInterval(()=>{
  let p = document.createElement("span");
  p.innerHTML="🌸";
  p.style.left=Math.random()*100+"vw";
  p.style.animationDuration=Math.random()*5+5+"s";
  petals.appendChild(p);
  setTimeout(()=>p.remove(),10000);
},500);

/* Brillitos */

const sparkles = document.querySelector(".sparkles");

setInterval(()=>{
  let s=document.createElement("span");
  s.innerHTML="✨";
  s.style.left=Math.random()*100+"vw";
  s.style.top=Math.random()*100+"vh";
  sparkles.appendChild(s);
  setTimeout(()=>s.remove(),2000);
},300);

/* Corazones mágicos */

function magicHearts(){
  const container=document.querySelector(".hearts");

  for(let i=0;i<15;i++){
    let h=document.createElement("span");
    h.innerHTML="💖";
    h.style.left=50+"vw";
    h.style.top=60+"vh";
    container.appendChild(h);
    setTimeout(()=>h.remove(),1000);
  }
}

/* Editar mensaje */

function editMessage(){
  let m=prompt("Escribe tu mensaje 💜");
  if(m){
    document.getElementById("message").innerText=m;
  }
}
