// const input=document.querySelector("#text");
// const addbutton=document.querySelector("#add");
// const list=document.querySelector("#list");

// addbutton.addEventListener("click",()=>{
//     const text=input.value;
//     if(text===""){
//         alert("input field is empty");
//     }
//     else{
//         const newep=document.createElement("li");
//         newep.innerText=text;
//         list.append(newep);
//         input.value="";
//     }
// })

// fetch code

const api="https://dummyjson.com/recipes";
const el=document.querySelector("#hi");
document.addEventListener("DOMContentLoaded",()=>{
fetch(api)
.then((recipe)=>recipe.json())
.then((data)=>{
    data.recipes.forEach((recipe)=>{
        const newel=document.createElement("div");
        newel.className="my-class";
        const image=document.createElement("img");
        image.src=recipe.image;
        image.alt=recipe.name;
        newel.append(image);
        el.append(newel);

      newel.style.display="flex";
    })
})
})
