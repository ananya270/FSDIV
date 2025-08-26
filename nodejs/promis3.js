const x = [1, 2, 3, 4, 5];
const newArr = x.map(item => {
    console.log(item);
    return item * 2;   
});
console.log(newArr); 
const newArr1 = x.filter(item => {
    return item % 2 === 0;
});
console.log(newArr1); 
const newArr2 = x.reduce((accumulator, current) => {
    return accumulator + current;
}, 0); 
console.log(newArr2); 
