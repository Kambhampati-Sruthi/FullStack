/*var arr=[10,20,30,40]
console.log(arr)
console.log(arr[0])
arr.push("A")
console.log(arr)
arr.unshift(1000)
console.log(arr)
arr.pop()
console.log(arr)
arr.shift()
console.log(arr)
arr[4]=534435
console.log(arr)
console.log(5==='5')
*/

var arr=[10,20,30,40,50,55]
for (let i=0;i<arr.length;i++){
    console.log(arr[i])
}
for (let val of arr){
    console.log(val)
}
arr.forEach((val,idx)=>{
    console.log(idx,val)
})
var arr1=[10,25,30,47,50,55]
var t1=arr1.filter((val)=>val%2===0)
console.log(t1)
var t2=arr1.filter((val)=>val%2!==0)
console.log(t2)
var t3=arr1.map((val,idx)=>{return val**2})
console.log(t3)
var t4=arr1.reduce((total,val)=>total+val,0)
console.log(t4)
var t5=arr1.reduce((p,val)=>p*val,1)
console.log(t5)


//let tt=arr1.filter((v)=>(v%2!==0))
//let tt=arr1.reduce((v,i)=>v+i,0)
console.log(arr1)
let tt=arr1.map((v,i)=>{return v*2})
console.log(tt)
var arr2=['a',10,2,30,'b','c','a']
