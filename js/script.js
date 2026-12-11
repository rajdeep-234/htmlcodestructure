// const inst="webskitters"//string
// console.log(inst)
// const age=20//number
// console.log(age)
// const stat=false//boolean
// console.log(stat)
// if (stat) {
//     console.log("yes,it'me")
// } else {
//     console.log("no,it's not me")
// }
// const student={
//     id:1,
//     name:'Raj'
// }//object
// console.log(student)
// console.log(student.id)
// console.log(student.name)
// const negintegers=[-1,-2,-3,-4,-5]//array

// console.log(negintegers)
// console.log(negintegers[0])//access first value of array

// const a=30
// const b=50
// console.log(a+b)//addition
// console.log(a-b)//subtraction
// console.log(a*b)//multiplcation
// console.log(a/b)//division
// console.log(a%b)//modulus or remainder
// console.log(a**b)//exponent
// console.log(a++)//increment-
// console.log(a--)//decrement-can't be reassigned in const

//concatenation
// const firstname="Raj"
// const lastname="Saha"
// console.log(firstname+" "+lastname)

// const x
// x=4
// console.log(x)

// let x=4
// x=5
// console.log(x)
// let x=6
// const address={
//     vill:'Natungram',
//     area:'Manasabari',
//     dist:'North 24 Parganas'
// }
// console.log(address.dist)
// address.dist='Birbhum'
// console.log(address)
// address={
//     vill:'Kanthi',
//     area:'Digha',
//     dist:'East Midnapore'
// }
// console.log(address)
// const student_info={
//     firstname:'Rajdeep',
//     lastname:'Moulik',
//     reg_no:104003004139,
//     address:{
//         vill:'Nutangram',
//         area:'Habra',
//         ward:6,
//         post_office:'Prafullanagar',
//         dist:'North 24 Parganas',
//         pincode:743268,
//         landmark:'Playground'
//     },
//     degree:'Bachelor of Technology',
//     department:'Electronics and Communication Engineering'
// }
// console.log('My name is:'+' '+student_info.name)
// console.log(`My name is:${student_info.firstname} ${student_info.lastname}`)
// console.log(`Reg_no:${student_info.reg_no}`)
// console.log(`Address->vill:${student_info.address.vill}`)
// console.log(`area:${student_info.address.area}`)
// console.log(`ward:${student_info.address.ward}`)
// console.log(`post office:${student_info.address.post_office}`)
// console.log(`dist:${student_info.address.dist}`)
// console.log(`pincode:${student_info.address.pincode}`)
// console.log(`landmark:${student_info.address.landmark}`)
// console.log(`degree:${student_info.degree}`)
// console.log(`department:${student_info.department}`)

// document.getElementById("query").innerHTML=student_info.firstname
// document.getElementById("query").innerHTML=`${document.getElementById("query").innerHTML} ${student_info.lastname}`
// document.getElementById("query").innerHTML=`${document.getElementById("query").innerHTML} ${student_info.degree} (${student_info.department})`

// const negintegers=[-1,-2,-3,-4,-5]
// console.log(negintegers)
//for of 
// let sum=0
// for(let int of negintegers) {
//   sum+=int
//   console.log(sum)
// }

// for (const key in object) {
    
// }
// const person={
//     firstname:'Raju',
//     lastname:'Sau',
//     roll_no:234
// }
// const token='jdskdlsgkldvlgkjdkvj'
// localStorage.setItem('service',JSON.stringify(person))
// const saved=JSON.parse(localStorage.getItem('service'))
// console.log(person.firstname)

//Globally scoped
// const academy="WEBSKITTERS"
// console.log(academy)
// document.getElementById("query").innerHTML=`${academy} ACADEMY`
//Function scoped
// function academyfunction(){
//     const academy="WEBSKITTERS"
// }
// document.getElementById("query").innerHTML=`${academy} ACADEMY`
// academyfunction()
//Difference between undefined and null
// let x
// console.log(x)

// let y=null
// y=9
// console.log(y)
// != shows null and undefined are equal but !== shows null and undefined are not equal
// let x=null
// if (x!=undefined) {
//     console.log('x is not undefined')
//     document.getElementById("query").innerHTML=`x is not undefined`
// } else {
//     console.log('x is undefined')
//     document.getElementById("query").innerHTML=`x is undefined`
// }
// if (x!==undefined) {
//     console.log('x is not undefined')
//     document.getElementById("query").innerHTML=`x is not undefined`
// } else {
//     console.log('x is undefined')
//     document.getElementById("query").innerHTML=`x is undefined`
// }

// let p=null
// let q=undefined
// console.log(typeof p)
// console.log(typeof q)

//Block scoped
// {
//     const person="Rahul"
//     let id=2
//     var pass="2B34"
// }
// console.log(person)
// console.log(id)
// console.log(pass)

// const x=4
// const x=5

// var x=6
// let x
// console.log(x)
// {
    //Under Temporal Dead Zone 
    // console.log(destination)//We tried to access variable under temporal dead zone so it gives us ReferenceError: destination is not defined
    //Under Temporal Dead Zone
    // var destination//now we declared a variable
    // console.log(destination)
    // var destination='Dharmatala'//now we also assigned it with a value
    // console.log(destination)
// }
//take input
// function formsubmit(e){
//     e.preventDefault()
//     const name=document.getElementById("name").value
//     const email=document.getElementById("email").value
//     const age=Number(document.getElementById("age").value)
//     if (age>=18) {
//        alert("You are eligible for driving")
//     } else {
//         alert("You are not eligible for driving")
//     }
//     console.log(`Name:${name}`)
//     console.log(`Email:${email}`)
//     console.log(`Age:${age}`)
// }
// const btn=document.querySelector(".submit-btn")
// btn.addEventListener("click",formsubmit)
//if-else
//loops-for loop, which loop, for of loop, for in loop,loop break,skip the printing(continue)
// for (let i = 0; i < 10; i++) {
//     console.log(i)
// }
// let i=2
// while (i<7) {
//     if (i===4) {
//         i++
//         continue
//     }
//     console.log(i)
//     i++
// }
// for (let i=2; i<7; i++) {
//     if (i===4) {
//         continue
//     }
//     console.log(i)   
// }
// const languages=['html','css','js','nodejs','expressjs','mongodb','reactjs','ts']
// console.log(languages)
// for (const lang of languages) {
//     console.log(lang)
// }
// const values=[4,3,7,9]
// let sum=0
// for(let item of values) {
//   sum+=item
// }
// console.log(sum)
// const employee={
//   id:100,
//   name:'Amal',
//   role:'ASE',
//   salary:30000
// }
// for (const key in employee) {
//   console.log(key,employee[key])
// }
// function sum(a,b){
//     return a+b
// }
// module.exports=sum
export function evenorodd(a){
    if ((a&1)==0) {
        return 1
    } else {
        return 0
    }
}
export function factorial(b) {
    let fact=1
    while (b>=0) {
        if (b==0) {
            fact=fact*1
            return fact
        } else {
            fact=fact*b--;
        }
    }
}








