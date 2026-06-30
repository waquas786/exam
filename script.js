let button=document.getElementById("btn")

function clickedbtn()
 {
  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;
  const newX = Math.floor(Math.random() * (windowWidth - 100));
  const newY = Math.floor(Math.random() * (windowHeight - 50));
  btn.style.left = `${newX}px`;
  btn.style.top = `${newY}px`;
  
}
let count=0;
//   count +=1
//   button.textContent=count


button.addEventListener('mouseover', clickedbtn())
button.addEventListener("click", function clicked(){
 button.textContent = "You have won";
    button.style.backgroundColor = "red";
    button.removeEventListener( "mouseover",clickedbtn(),false);
});
