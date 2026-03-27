// function findlargest(numbers){
//     let largest=numbers[0]
//     for(let i=1; i<numbers;i++){
//         if(numbers[i]>largest){
//             largest=numbers[i]
//         }
//     }
//     return largest
// }
// console.log(findlargest([9,8,7]))
 let btn = document.getElementById("menu-toggle");
let menu = document.querySelector("nav ul");

btn.onclick = function(){
    menu.classList.toggle("active");
}
const toggle = document.getElementById('dark-mode-toggle');
toggle.addEventListener('click', ()=>{
    document.body.classList.toggle('dark');
});