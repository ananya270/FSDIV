const x=() =>{
    console.log ("this is function x");
}
x();
const y = (cb)=>{
    console.log("this is function y");
    cb()
}
y(x);