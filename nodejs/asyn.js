// //way 1 to write asynch func
// async function test(){
//     return "i want paise 😭 ";
// }
// console.log(test());
//    //way 2 to writing asynch fn
// let test=async function(){
// }
//    //way 3 via arrow fnc
// let test =async()=>{

// }
async function test(){
   console.log("a");
await console.log("b");
   console.log("c");
   console.log("d");
}
test();
console.log("e");
console.log("f");
