
let manu=document.getElementById('manu');
let lorem=document.getElementById("lorem");
let btn =document.getElementById('btn');

     manu.addEventListener("click",()=>{
        btn.classList.toggle("hidden");
        lorem.classList.toggle("mt-30");
     })