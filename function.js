function greet(){//fn declaration
    console.log("good morning");
}
 console.log("hi");
 console.log("how are you");
 greet();//fn calling

 function day(){//fn declaration
    console.log("sunday");
}
 console.log("monday");
 console.log("tuesday");
 day();//fn calling

 function add(a,b){
    console.log(a+b)
 }
add(5,6);
function iseven(num){
    if(num%2===0){
        console.log("it is even ");
    }
    else{
        console.log("it is odd");

    }
}
iseven(4);
function isprime(num){
    if(num/1 && num/num){
        console.log("it is prime");
    }
    else{
         console.log("it is not prime");

    }
}
isprime(5);
function sub(a,b){


return a-b;
}
let result=sub(3,1);
console.log(result);


