// fetch API 
// the fetch api provides an interface for fetching
// (sending/receiving)resources.
// it uses Request and Response objects.
// the fetch() method is used to fetch a resource (data).

// let promise=fetch(url,[options]);


// AJAX is Asynchronus java script & xml

// JSON is java Script Object Notation

//json() method: returns a second promise that resolves with the 
// result of parsing the response body text as JSON (
// input is json ,output is Js object)

// process of calling api
// 1) we sent a request to api we get response 
// this response is in the form of JSON format

// 2)convert it into java script format. by using
// json() method.

// here fetch return the first promise 

// here json()method return the second promise

// const URL = "https://dummyjson.com/recipes";
// const res=document.querySelector("#hi");
// const get = async () => {
//   console.log("Getting data...");

//   const response = await fetch(URL);
//   const data = await response.json();
// res.innerText=data[0].name;
// };
// get();


// const APIURL="https://dummyjson.com/recipes";
// const Rootelement=document.getElementById('Root')
// fetch(APIURL)

// const apiURL = "https://dummyjson.com/recipes";
// const recipesElement = document.getElementById("recipes");
// document.addEventListener('DOMContentLoaded', function () {
//     fetch(apiURL)
//         .then((response) => response.json())
//         .then((data) => {
//             const recipesData = data.recipes;
            
//             // create html element 

//             const newRecipeElement = document.createElement('div');
//             newRecipeElement.className = 'recipe';
//             const imgSrc = recipesData[0].image;
//             newRecipeElement.innerHTML = `<img src=${imgSrc} alt="recipe image" />`;
//             recipesElement.append(newRecipeElement);
//         })
// })  

// const apiURL = "https://dummyjson.com/recipes";
// const recipesElement = document.getElementById("recipes");

// document.addEventListener("DOMContentLoaded", function () {
//   fetch(apiURL)
//     .then((response) => response.json())
//     .then((data) => {
//       const recipesData = data.recipes;

//       recipesData.forEach((recipe) => {
//         const newRecipeElement = document.createElement("div");
//         newRecipeElement.className = "recipe";

//         const image = document.createElement("img");
//         image.src = recipe.image;
//         image.alt = recipe.name;

//         newRecipeElement.append(image);
//         recipesElement.append(newRecipeElement);
//       });
//     });
// });

// const apiURL="https://dummyjson.com/recipes";
// const element=document.querySelector("#recipes");

// documwnt.addEventListner("DOMContentLoaded",function(){
//     fetch(apiURL)
//     .then((response)=>response.json())
//     .then((data)=>{
//         const resipiesdata=data.recipes;

//       resipiesdata.foreach((resipe)=>{
//         const newelement=document.createElement("div");
//         newelement.innerHTML="<img src=recipe.image";
//         element.append(newelement);
//       })
//     })
// })


// const api = "https://dummyjson.com/recipes";

// document.addEventListener("DOMContentLoaded", () => {
//   const element = document.querySelector("#recipes");

//   fetch(api)
//     .then((response) => response.json())
//     .then((data) => {
//       data.recipes.forEach((recipe) => {
//         const newRecipe = document.createElement("div");
//         newRecipe.className = "my-class";

//         const image = document.createElement("img");
//         image.src = recipe.image;
//         image.alt = recipe.name;

//         newRecipe.append(image);
//         element.append(newRecipe);
//       });
//     });
// });

// const api = "https://pokeapi.co/api/v2/pokemon/467";

// document.addEventListener("DOMContentLoaded", () => {
//   const element = document.querySelector("#list");

//   fetch(api)
//     .then((response) => response.json())
//     .then((data) => {
//       data.results.forEach((pokemon) => {
//         const item = document.createElement("li");
//         item.innerText= pokemon.name;
//         element.append(item);
//       });
//     });
// });

// const api = "https://pokeapi.co/api/v2/pokemon?limit=100000";

// document.addEventListener("DOMContentLoaded", () => {
//   const element = document.querySelector("#list");
//   fetch(api)
//     .then((response) => response.json())
//     .then((data) => {
//       data.results.forEach((pokemon) => {
//         const item = document.createElement("li");
//         item.textContent = pokemon.name;
//         element.append(item);
//       });
//     });
// });


// const api="https://dummyjson.com/recipes";
// const recipes=document.querySelector("#recipes");

// document.addEventListener("DOMContentLoaded",()=>{
//     fetch(api)
//    .then((response)=>response.json())
//    .then((data)=>{
//     data.recipes.forEach((resipe)=>{
//         const newelement=document.createElement("div");
//         newelement.className="my-class";
//         const image = document.createElement("img");
//         image.src=resipe.image;
//         image.alt=resipe.name;

//        newelement.append(image);
//        recipes.append(newelement);
//     })
//    })
    
// const api="c";
// const list=document.querySelector("#recipes");
// document.addEventListener("DOMContentLoaded",()=>{
//     fetch(api)
//     .then((response)=>response.json())
//     .then((data)=>{
//         data.recipes.forEach((recipe)=>{
//             const newel=document.createElement("div");
//             newel.className="my-class";
//             const image=document.createElement("img");
//             image.src=recipe.image;
//             image.alt=recipe.name;
//             newel.append(image);
//             list.prepend(newel);
//         })
//     })
// })

// const api="https://pokeapi.co/api/v2/pokemon?limit=100000";

// const list=document.querySelector("#list");
// document.addEventListener("DOMContentLoaded",()=>{
//     fetch(api)
//     .then((response)=>response.json())
//     .then((data)=>{
//         data.results.forEach((pokemon)=>{
//             const newep=document.createElement("li");
//             newep.innerText=pokemon.name;
//             list.append(newep);
//         })
//     })
// })

const api=""