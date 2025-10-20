// document.getElementById("main-heading").textContent="Fruit World";
// document.getElementById("main-heading").style.color="orange";
// document.getElementById("header").style.backgroundColor="green";
// document.getElementById("header").style.borderBottom="2px solid orange";
// document.getElementById("basket-heading").style.color="green";
// document.getElementsByClassName("fruit")[2].style.backgroundColor="yellow";

// const parentdiv=document.getElementById("thanks");
// const para=document.createElement("p");
// para.textContent="Please visit us again";
// parentdiv.appendChild(para);


// // for making bold all the fruit elemnt

// const frut=document.getElementsByClassName("fruits");
// for(let i=0; i<frut.length;i++){
//     frut[i].style.fontWeight="bold";
// }
// document.getElementsByTagName("li")[4].style.color="blue";
// const lielements=document.getElementsByTagName("li");
// for(let i=0; i<lielements.length;i++){
//     lielements[i].style.fontStyle="italic";
// }




// query selector

const mainheading=document.querySelector("#main-heading");
mainheading.style.textAlign="right";

const basketheading=document.querySelector("#basket-heading");
basketheading.style.color="brown";

const fruits=document.querySelector(".fruits");
fruits.style.backgroundColor="grey";

const listitems=document.querySelectorAll("li");
for(let i=0; i<listitems.length; i++){
    if(i%2==0){
        listitems[i].style.backgroundColor="red";
        listitems[i].style.color="white";

    }else{
        listitems[i].style.backgroundColor="white";
    }
}
