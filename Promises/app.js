


let firstPromise = new Promise((resolve,reject)=>{
    let success = false;
    if(success){
        resolve("Promise Fullfilled")
    }else{
        reject("Rejected");
    }
})
firstPromise.then((message)=>{
    console.log('Then Message : ' + message);
}).catch((error)=>{
    console.log('error Message : ' + error);
})



let promise1 = new Promise((resolve, reject) => {
    setTimeout(resolve, 1000, "first");
})
let promise2 = new Promise((resolve, reject) => {
    setTimeout(resolve, 2000, "second");
})
let promise3 = new Promise((resolve, reject) => {
    setTimeout(reject, 5000, "third");
})

Promise.all([promise1, promise2, promise3])
.then((values)=>{
    console.log(values)
}).catch((error)=>{
    console.log("error: ", error)
})


