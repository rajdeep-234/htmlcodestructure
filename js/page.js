// function whichday(e){
//     e.preventDefault()
//     const day=Number(document.getElementById("day").value)
//     switch (day) {
//         case 1:
//             document.getElementById("dayname").innerHTML="Sunday";
//             break;
//         case 2:
//             document.getElementById("dayname").innerHTML="Monday";
//             break;
//         case 3:
//             document.getElementById("dayname").innerHTML="Tuesday";
//             break;
//         case 4:
//             document.getElementById("dayname").innerHTML="Wednesday";
//             break;
//         case 5:
//             document.getElementById("dayname").innerHTML="Thursday";
//             break;
//         case 6:
//             document.getElementById("dayname").innerHTML="Friday";
//             break;
//         case 7:
//             document.getElementById("dayname").innerHTML="Saturday";
//             break;
//         default:
//             document.getElementById("dayname").innerHTML="invalid day";
//             break;
//     }
//     console.log(`Day:${day}`)
// }
// const btn=document.getElementById("submit-btn")
// btn.addEventListener("click",whichday)

// function positiveornegative(e){
//     e.preventDefault()
//     const num=document.getElementById("num").value
//     if (num>0) {
//         document.getElementById("posorneg").innerHTML=`${num} is positive`
//     } else {
//         document.getElementById("posorneg").innerHTML=`${num} is negative`
//     }
//     console.log(`Num:${num}`)
// }
// const checkbtn=document.getElementById("check-btn")
// checkbtn.addEventListener("click",positiveornegative)

// function votingelig(e){
//     e.preventDefault()
//     const age=document.getElementById("age").value
//     if (age>21) {
//         document.getElementById("voting").innerHTML="Eligible for voting"
//     } else {
//         document.getElementById("voting").innerHTML="Not Eligible for voting"
//     }
//     console.log(`Age:${age}`)
// }
// const eligbtn=document.getElementById("verify")
// eligbtn.addEventListener("click",votingelig)

// function sumcalculation(e) {
//     e.preventDefault()
//     let input=document.getElementsByName("array[]")
//     console.log(typeof input)  
//     let sum=0
//     document.getElementById("total").innerHTML=`${sum}`
//     for (let i = 0; i < input.length; i++) {
//         sum+=Number(input[i].value)
//         document.getElementById("total").innerHTML=`${sum}`
//     }
// }
// const sumbtn=document.getElementById("calcsum")
// sumbtn.addEventListener("click",sumcalculation)
// const student={
//     id:100,
//     name:"Akash Das",
//     degree:"B.Tech",
//     department:"ECE",
//     college:"IEM,Kolkata",
//     passout:2023
// }
// document.getElementById("selfintro").innerHTML=`My name is ${student.name}.My student id is ${student.id}.I am a ${student.degree} graduate in the department ${student.department} from ${student.college} in ${student.passout}`
//JS Object
// const student={}
// student.id=100
// student.name="Amal"
// student.degree="B.Tech"
// student.department="ECE"
// console.log(student)
// student.credential=function () {
//     document.getElementById("credential").innerHTML=(`${this.name}(${this.degree}(${this.department}))`)
// }
// student.credential()
// console.log(JSON.stringify(student))
// console.log(typeof(JSON.stringify(student)))
// console.log(JSON.parse(JSON.stringify(student)))
// console.log(typeof(JSON.parse(JSON.stringify(student))))
// const student={
//     "id":100,
//     "name":"Amal",
//     "degree":"B.Tech",
//     "depatment":"ECE"
// }
// console.log(student)
// console.log(student.credential())
// const sum=require('./script')
// console.log(sum(23,45))
// console.log('connected')
// const jsonstud=JSON.stringify(student)
// localStorage.setItem("user",jsonstud)
// const getjsonstud=localStorage.getItem("user")
// document.getElementById("into").innerHTML=getjsonstud

// console.log(getjsonstud)
// console.log(typeof getjsonstud)
// const getobjstud=JSON.parse(getjsonstud)
// console.log(getobjstud)
// console.log(typeof getobjstud)
// document.getElementById("into").innerHTML=`My name is ${getobjstud.name}, My id is ${getobjstud.id}, I am a ${getobjstud.degree} student department of ${getobjstud.department}`

// const token='fbgefgbebebebebeegbegb'
// localStorage.setItem("token",token)
// localStorage.removeItem("token")
// localStorage.removeItem("user")
// let array=[]
// array[0]=20000
// array[1]=30000
// array[2]=50000
// array[3]=70000
// console.log(array)
// console.log(typeof array)
// document.getElementById("into").innerHTML=array.toString()
// document.getElementById("into").innerHTML=JSON.stringify(array.length)
// const prices=new Array(20000,30000,40000,50000)
// console.log(prices)
// prices[prices.length]=60000
// console.log(prices)
// prices[2]=80000
// console.log(prices)
// console.log(typeof prices)
// prices=[30000,50000,60000]
// console.log(prices)
// console.log(prices.toString())
// console.log(JSON.stringify(prices))
// import {evenorodd,factorial} from './script.js'
// function messegeevenorodd(e) {
//     e.preventDefault()
//     let num=Number(document.getElementById("Numbertype").value)
//     if (evenorodd(num)) {
//         document.getElementById("into").innerHTML=`${num} is even`
//     } else {
//         document.getElementById("into").innerHTML=`${num} is odd`
//     }
// }
// const checkbtn=document.getElementById("isevenbtn")
// checkbtn.addEventListener('click',messegeevenorodd)

// function factorialcalculate(e) {
//     e.preventDefault()
//     let data=Number(document.getElementById("Numberforfactorial").value)
//     document.getElementById("fact").innerHTML=`Factorial is ${factorial(data)}`
// }
// const factbtn=document.getElementById("factbtn")
// factbtn.addEventListener('click',factorialcalculate)

// function agecalculate(e) {
//     e.preventDefault()
//     let birthdate=document.getElementById("birthdate").value.split("/")
//     let birthyear=Number(birthdate[2])
//     let birthmonth=Number(birthdate[0])
//     let birthday=Number(birthdate[1])
//     let todayyear=2026
//     let todaymonth=12
//     let todaydate=4
//     let cyear=todayyear-birthyear
//     let cmonth=todaymonth-birthmonth
//     let cdate=todaydate-birthday
//     document.getElementById("age").innerHTML=`${cyear}/${cmonth}/${cdate}`
// }
// const agebtn=document.getElementById("agebtn")
// agebtn.addEventListener('click',agecalculate)
let users=[
    {id:1,uname:"Amal"},
    {id:2,uname:"Akash"},
    {id:3,uname:"Suman"}
]
users.forEach(function user_details(user) {
    localStorage.setItem(`users${user.id}`,JSON.stringify(user))//localstorage can store JSON string not JS data structures
})
users.forEach(function access_user(user){
    console.log(localStorage.getItem(`users${user.id}`))
})
// users.forEach(function delete_user(user){
//     localStorage.removeItem(`users${user.id}`)
// })





