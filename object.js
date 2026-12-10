// const student={
//     fullname:"vansh soni";
//     marks:94.3,
//     printMarks:function(){
//         console.log(this.marks);
//     },

// synchoronus programming

// console.log("1");
// console.log("2");
// console.log("3");

// output?

// 1
// 2
// 3

// //asynchronous programming
// function hello(){
//     console.log("hellow");
// }
// setTimeout(hello,2000)//timeout 2sec=2000;
// // hellow print after 2 sec

// console.log("one");
// console.log("two");
// setTimeout(()=>{
//     console.log("Three");
// },4000);
// console.log("four");

// console.log("Five");

// function sum(a,b){
//     console.log(a+b);
// }
// function calculate(a,b,sumCallback){
//     sumCallback(a,b);
// }
// // calculate(3,5,sum);
// calculate(1,2,(a,b)=>{
//     console.log(a+b);
// })

// const hello=()=>{
//     console.log("heloow");
// }
// setTimeout(hello,3000);

// function getData(dataId,getnextdata){

//     setTimeout(()=>{
//  console.log("dATA",dataId);
//  if(getnextdata){
//      getnextdata(); 
//  }
//     },2000);
// }
// // getData(2);
// // getData(3);

// // this code is known as call back this is a nested callback .
// // it forms a pyramid structure
// getData(1,()=>{
//     getData(2,()=>{
//         getData(3,()=>{
//             getData(4);
//         });
//     });
// });

// let promise=new Promise((resolve,reject)=>{
//     console.log("I am a promise");
// // resolve(1234);
// reject("this is not working");
// });

// function getdata(dataid,getnextdata){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataid);
//             resolve("sucess");
//             if(getnextdata){
//                 getnextdata();
//             }
//         },5000);
//     })
// }
// let result=getdata(123);
// console.log(result);    


// function asyncfun(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("Some Data 1");
//             resolve("success");
//         },4000);
//     });
// }


// function asyncfun2(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//         console.log("data2");
//         resolve("sucess");
//         },6000)
//     })
// }

// console.log("fetching data 1");
// asyncfun().then((res)=>{
//   console.log("fetching data 2");
//   asyncfun2().then((res)=>{
//     })
// })





// promise chain

function getData(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("data", dataId);
            resolve("sucess");
        },4000);
    });
}

//promise chain;

//  getData(1).then((res) => {
//     console.log(res);
//     getData(2).then((res)=>{
//         console.log(res);
//     });
// });

//promise chaning 
// getData(1)
// .then((res)=>{
//     return getData(2);
// })
// .then((res)=>{
//       return getData(3);
// })
// .then((res)=>{
// console.log(res);
// });

function api(){
    return new Promise ((resolve,reject)=>{
        setTimeout(()=>{
            console.log("wether api");
            resolve(200);

        },2000);
    });
}
async function getwetherdata(){
    await api();//1st call
    await api();//2nd call
}
// console.log("hlo user how are you ");