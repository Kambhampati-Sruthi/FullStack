console.log("Welcome");
console.log("ToJavaScript");
console.log("Linking JavaScript");
console.log(name)
console.log(v)
let y
console.log(y)
var n
console.log(n)
var n="a"
console.log(n,typeof(n))
var name="abc"
console.log(name,typeof(name))
let x=10
console.log(x,typeof(x))
const pi=3.14
console.log(pi,typeof(pi))
//console.log(l)
var v=100
console.log(v)
var m=80
if(m>90 && m<=100){
console.log("A+")
}
else if(m>80 && m<=90){
console.log("A")
}
else if(m>70 && m<=80){
    console.log("B+")
}
else if(m>60 && m<=70){
    console.log("B")
}
else{
    console.log("Failed")
}
for(let val=0;val<=6;val++){
    console.log("val=",val)
}
var arr=[10,20,30,40,50]
for(let val of arr){
    console.log("value=",val)
}
let a=[12,24,35,35,55]
for(let v of a){
    console.log("v=",v)
}
var person={
    name:"xyz",
    mobileno:"35424345",
    age:19
}
for(let key in person){
    console.log(key,person[key])
}
let s={
    name:"ab",
    dept:"AI&DS"
}
for(let k in s){
    console.log(k,s[k])
}
day=5
switch(day){
    case 1:console.log("Monday")
          break
    case 2:console.log("Tuesday")
          break
    case 3:console.log("Wednesday")
          break
    case 4:console.log("Thursday")
          break
    case 5:console.log("Friday")
          break
    case 6:console.log("Saturday")
          break
    case 7:console.log("Sunday")
          break 
    default:console.log("Invalid input")
}