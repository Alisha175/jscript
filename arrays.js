//arrow function
const addition= (a,b) => {console.log(a+b);}
addition(8,4);
let name=`Alisha`;
let age=21;
console.log(`my name is ${name}.my age is ${age}`);
let arr=[1,2,3,4,5,"s",true,66];


console.log(arr[3]);//accessing element 4TH


arr[2]=100;//modifying element 3rd
console.log(arr);


arr.push(200);//adding element at the end
console.log(arr);


arr.unshift(0);//adding element at the beginning
console.log(arr);


arr.pop();//removing element from the end
console.log(arr);


arr.shift();//removing element from the beginning
console.log(arr);


for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
} //TRAVERSING AN ARRAY


//ForfEach loop
arr.forEach((element)=>{
    console.log(element);
})
console.log(arr.includes(100)); //checking if element exists in the array
console.log(arr.indexOf(100));//finding index of an element in the array
