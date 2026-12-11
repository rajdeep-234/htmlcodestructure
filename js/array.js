//Let, in a class,70 students are available. So, for a particular subject, we take a sample of some students and store their marks out of 30 in an array named 'marks'
const marks=[30,27,28,26,25,26,23]
//We took a sample of marks of some students. So we want to know the number of students whose sample we took.
let noofstudents=marks.length
console.log(`number of students->${noofstudents}`)
//Now,when we add practical marks out of 10 of those sampled students by create an array of practical marks name 'prac_marks'
const prac_marks=[10,10,9,8,9,7,8]
const total_marks=marks.map(function totalmarks(theory_marks,index) {
    return theory_marks+prac_marks[index]
})
console.log(total_marks)
//Now,we want the marks students obtained is less than and equal to 25
const des_marks=marks.filter(function lessthanpassmarks(theory_marks) {
    if (theory_marks<=25) {
        return theory_marks
    }
})
console.log(des_marks)
console.log(`number of students below and obtained 25->${des_marks.length}`)
//Calculate the average of the marks of the students
let sum_marks
const sumofmarks=marks.reduce(sum_marks=function(accumulator,currentvalue,currentindex,array){
    accumulator=accumulator+currentvalue
    return (accumulator)
})
console.log(`Average of the marks of the students->${sumofmarks/noofstudents}`)
// const sum=function(a=7,b) {
//     return (a+b)
// }
// console.log(sum(undefined,5))
const rem=function (num) {
    return function divisor(div){
        return num%div
    }
}
const final_rem=rem(17)
console.log(final_rem(11))
// function operate(fn,value){
//     console.log(fn(value))
// }
// operate(rem,15)
//array destructuring
// const colors=['red','green','blue']
// const [color1,color2,color3]=colors
// console.log(color1,color2,color3)
// //object destructuring
// const employee={
//     id:1,
//     ename:"Amal",
//     role:"ASE"
// }

// const {id,ename,role}=employee
// console.log(id,ename,role)
//math functions for date calculations
function getDaysBetweenDates(date1, date2) {
    const oneDay = 1000 * 60 * 60 * 24; // milliseconds in one day
    const diffTime = Math.abs(date2 - date1); // calculate the difference in milliseconds
    return Math.floor(diffTime / oneDay);// convert milliseconds to days
}


const date1 = new Date('2023-01-01');
const date2 = new Date('2023-01-15');
const daysBetween = getDaysBetweenDates(date1, date2);
console.log(`Days between ${date1.toDateString()} and ${date2.toDateString()}: ${daysBetween}`);


//date functions
 function addDaysToDate(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}


const initialDate = new Date('2023-01-01');
const newDate = addDaysToDate(initialDate, 10);
console.log(`Adding 10 days to ${initialDate.toDateString()} results in: ${newDate.toDateString()}`);

// const employee={
//     id:1,
//     ename:'Amal',
//     role:'ASE'
// }
// const {id,...a}=employee
// console.log(id,a)

// const user1 = {
//     name: "Raju",
//     age: 28
// };

// const user2 = {
//     name: "Rahul",
//     age: 25
// };

// function userDetails() {
//     console.log(`My name is ${this.name}`);
// }

// userDetails(); //undefined error because this is not defined in the global context

//Because userDetails() is called independently, so this does not refer to user1 or user2 (in strict mode, this is undefined).

//Now let's solve this using call(), apply() and bind().


//**********************call()

// The call() method immediately invokes a function and allows us to pass an object as the value of this.

// Syntax:
// functionName.call(object, arg1, arg2);

//example:
// const user1 = {
//     name: "Raju",
//     age: 28,
//     address:"kolkata"
    
// };

// function userDetails(city, country) {
//     console.log(`Name: ${this.name}`);
//     console.log(`Age: ${this.age}`);
//     console.log(`Address: ${this.address}`);
//     console.log(`City: ${city}`);
//     console.log(`Country: ${country}`);
// }

// userDetails.call(user1, "Kolkata", "India");


//*********apply() method
// The apply() method works exactly like call(), but the arguments are passed as an array.

// Syntax:
// functionName.apply(object, [arg1, arg2]); */

//example:
// const user1 = {
//     name: "Raju",
//     age: 28
// };

// function userDetails(city, country) {
//     console.log(`Name: ${this.name}`);
//     console.log(`Age: ${this.age}`);
//     console.log(`City: ${city}`);
//     console.log(`Country: ${country}`);
// }

// userDetails.apply(user1, ["Kolkata", "India"]);


// bind() method
// The bind() method does not execute the function immediately.

// Instead, it returns a new function with a permanently bound this value.

//const newFunction = functionName.bind(object, arg1, arg2);

//example:
// const user1 = {
//     name: "Raju",
//     age: 28
// };

// function userDetails(city, country) {
//     console.log(`Name: ${this.name}`);
//     console.log(`Age: ${this.age}`);
//     console.log(`City: ${city}`);
//     console.log(`Country: ${country}`);
// }

// const result = userDetails.bind(user1, "Kolkata", "India");

// // Function executes here
//  result();



//production


// const employee1 = {
//     name: "Raju",
//     salary: 50000,

//     details: function (department) {
//         console.log(`Name: ${this.name}`);
//         console.log(`Salary: ${this.salary}`);
//         console.log(`Department: ${department}`);
//     }
// };

// const employee2 = {
//     name: "Rahul",
//     salary: 60000
// };

// // Borrow employee1's function
// employee1.details.call(employee2, "Development");
// const path=require('path')
// console.log(path.basename('/foo/about.html'))
// const http=require('http')

// const server=http.createServer((req,res)=>{
//     res.writeHead(200,{'Content-Type':'text/plain'})
//     res.end('This is simple http server')
// })
// const port=3000
// server.listen(port,()=>{
//     console.log(`server is running port ${port}`)
// })
// const fs=require('fs')
// fs.appendFile
//asynchronous programming:we have to understand first the synchronous programming-which is sequential execution of code
// function mul(a,b){
//     return a*b
// }
// function sum(a,b) {
//     return a+b
// }
// function sumofproducts(firstoperation,secondoperation,a,b,c){
//     return secondoperation(firstoperation(a,b),firstoperation(c,3))
// }
// function productofsum(firstoperation,secondoperation,a,b,c) {
//     return secondoperation(firstoperation(a,b),firstoperation(c,1))
// }
// let sop=sumofproducts(mul,sum,2,3,8)
// // let pos
// setTimeout(
//     function () {
//         // pos=productofsum(sum,mul,2,4,5)
//         document.getElementById("productofsums").innerHTML=`${productofsum(sum,mul,2,4,5)}`
//         // console.log(productofsum(sum,mul,2,4,5))
//     },4000
// )
// document.getElementById("result").innerHTML=`${sop}`
// console.log(sop)
// mul(2,3)
// sum(2,3)
//code execution depends on function calling sequence not function definition sequence
// new Promise(function datareceive(res,rej){
//     let success=true
//     if (success) {
//         console.log("Data received successfully")
//     } else {
//         console.log("Data rejected for an error")
//     }
// }).then((data)=>{
//     console.log(data)
// }).catch((error)=>{
//     console.log(error)
// })
// function displaytxt(statement){
//     // console.log(statement)
//     document.getElementById("result").innerHTML=statement
// }
// fetch('https://jsonplaceholder.typicode.com/albums')
// .then(function extract(res){
//     return res.text()
// })
// .then(function read(text) {
//     displaytxt(text)
// }).catch(function handlerror(error){
//     displaytxt(error)
// }).finally(function end(){
//     // console.log('Finished!')
//     document.getElementById("productofsum").innerHTML=`Finished!`
// })
//creating a promise
function displaymessage(message){
    // console.log(message)
    document.getElementById("result").innerHTML=message
}
new Promise(function meal(res,rej){
    let ismealready=true
    setTimeout(() => {   
        if (ismealready) {
            res(fetch('https://jsonplaceholder.typicode.com/albums'))
        } else {
            rej('Sorry,your search is not available')
        }
    }, 3000);
}).then(function(res){
    return res.text()
}).then(function(data){
    displaymessage(data)
}).catch(function(error){
    displaymessage(error)
})



