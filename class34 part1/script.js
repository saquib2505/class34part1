let heading = document.querySelectorAll(".heading");
let convertHeading = Array.from(heading);

convertHeading.map(item=>{
    console.log(item);
    let count = 0;
function counterJs(){
    if(count<item.dataset.number){
    count++;
    item.innerHTML = count;
}else{
    clearInterval(stop);
    
    }
}
let stop = setInterval(()=>{
    counterJs();
},item.dataset.speed)

})

