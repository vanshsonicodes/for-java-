const input = document.querySelector("#input");
const addbutton = document.querySelector("#addbutton");
const list = document.querySelector("#list");

document.querySelector("body").style.backgroundColor="red";
addbutton.addEventListener("click",()=>{
    const task=input.value;
    if (task===""){
        alert("input field is empty");
    }
    else{
        const el=document.createElement("li");
        el.innerText=task;
        list.append(el);
        el.style.color="blue";
        el.style.backgroundColor="pink";
        input.value="";
    }
})