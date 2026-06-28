function scrollNext(){
  document.getElementById("about").scrollIntoView({behavior:"smooth"});
}

/* Light confetti (minimal) */
function launchConfetti(){
  for(let i=0;i<40;i++){
    const c=document.createElement("div");
    c.style.position="fixed";
    c.style.left=Math.random()*100+"vw";
    c.style.top="-10px";
    c.style.width="8px";
    c.style.height="8px";
    c.style.background=`hsl(${Math.random()*360},100%,50%)`;
    c.style.animation="fall 3s linear";
    document.body.appendChild(c);
    setTimeout(()=>c.remove(),3000);
  }
}

/* Countdown */
const nextBirthday=new Date(new Date().getFullYear()+1,0,1);

setInterval(()=>{
  const now=new Date();
  const diff=nextBirthday-now;

  document.getElementById("days").innerText=Math.floor(diff/86400000);
  document.getElementById("hours").innerText=Math.floor(diff/3600000)%24;
  document.getElementById("minutes").innerText=Math.floor(diff/60000)%60;
  document.getElementById("seconds").innerText=Math.floor(diff/1000)%60;
},1000);