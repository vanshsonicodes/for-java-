// synchronise code;
// that runs line after line. 
// example

// console.log("hi i run first");
// console.log("hi i run second");
// console.log("hi i run third");


// asynchronise code in which we add time when the code run i wil show 

// setTimeout (()=>{
//     console.log("I am one ");
// },2000); // this code run after 2 sec 
// console.log("i am two");
// console.log("i am three");
// console.log("i am three");

// here (i am one) print at last.

//callback function

// // function sum(a,b){
// //     console.log(a+b);
// // }
// // function result(a,b,callback){
// //     callback(a,b);
// // }
// // result(5,6,sum);


// //promises;


// function getdata(newdata) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("Hello, user");
//             resolve(newdata);
//         }, 2000);
//     });
// }

// getdata("success").then((result) => {
//     console.log(result);
// });
