let a=12;
let b=23;

console.log("addition",a+b);
console.log("subtraction",a-b);
console.log("multiplications",a*b);
console.log("modulus",a%b);
console.log("division",a/b);

//assignment operations
a+=10;
console.log(a);


//comparison operator
let c=5;
let d='5';

console.log(c==d); //true
console.log(c===d);  //false

console.log(a<b);
console.log(a<b);
console.log(a>=b);

console.log(c!=d);


//logical operatos
let age=20;
console.log(age>5 && age>30);
console.log(age>5 || age>30);
//increment
a++;
console.log(a);
//decrement
a--;
console.log(a);
//ternary operator
console.log(age>18? 'eligible to vote' :'not eligible');
    let marks=80;
    if(marks>=90)
    {
        console.log("grade E");
    }
    else if(marks>75 && marks<90){
        console.log("grade A")
    }
    else if(marks>35 && marks<75){
        console.log("grade B");
    }
    else
    {
        console.log("fail");
    };

    let e=47;
    if(e%2==0){
        console.log("even number");
    }
    else{
    console.log("odd");
    }
