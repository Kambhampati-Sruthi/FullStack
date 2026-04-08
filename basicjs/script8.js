
/*var name='Sruthi'
var city="eluru"
var msg=`Welcome to javascript`
var msg1='JS is dynamic and Js gives interactivity to web pages.'
console.log(name,typeof(name))
console.log(city,typeof(city))
console.log(msg,typeof(msg))
console.log(city.toUpperCase())
console.log(name.toLowerCase())
console.log(msg.charAt(6))
console.log(name.charAt(10))
console.log(name.indexOf('S'))
console.log(msg.indexOf('t'))
console.log(msg.indexOf('come'))
console.log(msg.replace('javascript','JavaScript'))
console.log(msg1.replaceAll('JS','JavaScript'))
console.log(city.includes('v'))
console.log(city.includes('e'))
console.log(msg.split(' '))
var msg2=`Welcome-to-JavaScript`
console.log(msg2.split('-'))
console.log(msg.slice(5))
console.log(msg1.slice(20))
var var1="  Js "
console.log(var1.trim(),var1.length,var1.trim().length)
console.log(var1.trimStart(),var1.length,var1.trimStart().length)
console.log(var1.trimEnd(),var1.length,var1.trimEnd().length)


var person={
    name:"Sruthi",
    city:`Polasigudem`,
    cgpa:9.3
}
console.log(person,typeof(person))
console.log(person.name)
console.log(person['city'])
console.log(person['cgpa'])
console.log(person)
person['city']="Eluru"
console.log(person)
person['college']="Rce"
console.log(person)
person['mobileno']=8978
console.log(person)
delete person['mobileno']
console.log(person)
person.mobileno=8978
console.log(person)
delete person.mobileno
console.log(person)
for (let key in person){
    console.log(key,person[key])
}
for(let i in person){
    console.log(i,person.college)
}
*/
console.log('Nested Objects')
var person={
    name:"abc",
    address:{
        city:"Polasigudem",
        state:"AP",
        pincode:534452
    },
    mobileno:8978,
    college:{
        name:"RCE",
        city:"Eluru",
        department:'AI&DS'
    },
    classes:{
        training:{
            specific:true,
            regular:false,
            academic:{
                python:true,
                java:false
            }
        }
    }

}
console.log(person)
console.log(person.address.city)
console.log(person.address)
console.log(person.classes.training.academic)
var students=[
    {rolNo:101,
        name:"abc",
        cgpa:9.2
    },
    {rolNo:102,
        name:"def",
        cgpa:9.0
    },
    {rolNo:103,
        name:"xyz",
        cgpa:9.2
    }
]
console.log(students)
console.log(students[1].name)
console.log(students[0].cgpa)
