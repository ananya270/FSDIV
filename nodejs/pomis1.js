let promise = new Promise((resolve,reject) => {
    let a=5;
    if(a==5){
        resolve("op is success")
    }
    else{
        reject("error!!!!!!!some issue")
    }
});
promise.then((data) =>{
    console.log(data);

}).catch((error)=> {
    console.log(error);
});



