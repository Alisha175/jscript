const user={
    name:"John",
    age:30,
    gender:"male"
}
//accessing any element
console.log(user.name);
console.log(user["name"]);
//updating
user.age=31;
console.log(user);
console.log(user.age);
//adding new element
user.city="New York";
console.log(user.city);
user.animal="dog";
console.log(user.animal);

//deleting element
delete user.city;
console.log(user.city);
for(let key in user){
    console.log(key);
    console.log(key+":"+user[key]);
    console.log(user[key]);
}
let students=[
    {
    id:1,
    name:"Alice",
    age:20}
,
    {
     id:2,
    name:"Bob",
    age:22}
    ,
    {
         id:3,
    name:"Ali",
    age:20}
]
console.log(students[1].name);
let numbers=[1,2,3,4,5];
//mapping
let squares=numbers.map(el=>el*el);
console.log(squares);
//filtering
let evennumbers=numbers.filter(el=>el%2==0);
console.log(evennumbers);

let PermissionStatus=[
    {
        name:"Alice",   
        age:21},
    {
        name:"Bob",
        age:19},
    {
        name:"Charlie",
        age:25}
]
let new_array = PermissionStatus.filter((i)=>i.age>20);
console.log(new_array);









