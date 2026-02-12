// console.log("hello")
// let a=20;
// let b=40
// console.log(a)
// console.log(a*b)
// console.log(a/b)
// console.log(a-b)


// data type of js

// 1 - > premitive
// single value sort krta hai 

// immuatable - > can not be modified afeter creation 

// number - > all no
// string - > collection of charecter follwed by ''or ""
// boolaen - >  
// undefine - >
// null - >
// bigint - > 2powre 53 bad ka data store hoga 
// Symbol - >unique charecter

// 2 - > non premitive
//  multiplue value
// can be modified afeter creation


// array - >
// Object
// set 
// function - >

// premitive
// num
// let  c=20;
// console.log(typeof a)


// let name='sayali';
// console.log(typeof name)

// let A=true;
// console.log(typeof true)


// let d=null;
// console.log(typeof d)

// let num=1489532n
// console.log( typeof num)

// let sym1=symbol('pardhi')
// let smy2 =symbol('pardhi')
// console.log(sym1==sym2)

// Array - > collection of data 

// let arr=[1,5,9, 5,52,46,80]
// arr[4]="sayali"
// console.log(arr)

// Pop - > removed from last
// push - > add from last
// shift - > removed from start
// unshift - > add from start

// arr=[1,5,9,3,5,7,6,4,]

// arr.push("hi")
// arr.pop()
// arr.shift()
// arr.unshift("uff")
// console.log(arr)

// object 
// key: value
// let laptop={

//     "brand":"hp" ,
//     color: "black",
//     price:5000,

    
// }
// // console.log(laptop.color)
// laptop.RAM="16GB"
// laptop.brand="dell"
// laptop.price=60000
// console.log(laptop)


// set
// arr=[1,5,9,3,5,7,6,4,]
 
// let numbers = new set(arr);

// let num= new set([1,5,9,3,5,7])
//  console.log(num)

//  add.set(80)
//  delete set(5)

// function

// function decleration
// function expressretion
// arrow function

// IIFE 
// anonymous function 

// function maggi() {
// console.log('shope')
// console.log('boil water')
// console.log('masala')
// console.log('serve')
// }
// maggi()

// expression
// let maggi=function() {
// console.log('shope')
// console.log('boil water')
// console.log('masala')
// console.log('serve')
// }
// maggi()

// arrow
// let maggi=()=> {
// console.log('shope')
// console.log('boil water')
// console.log('masala')
// console.log('serve')
// }
// maggi()

// opreter 

// opreter are used to perform opretion of data 
 
// type of opreter 
// arthmatic 
// comparision
// logical
// assignment
// bitwise
// ternery opreter - > conditional satatment

// let a=20
// let b=30
// console.log(a+b)
// console.log(a-b)
// console.log(a*b)
// console.log(a/b)
// console.log(a%b)

// comparision opreter
// console.log(a>b)
// console.log(a<b)
// console.log(a>=b)
// console.log(a<=b)

// losely camparision opreter 
// stricly camparision opreter

// let a=100
// let b= 100
// let c='100'
// console.log(a=b)
// console.log(a==c)
// console.log(a===c)

// assignment opreter
// a=a+50
// a+=50
// b*=60
// c/=50
// console.log(c)

// logical

// and
// let a=20
// let b=30
// console.log(a>b && a<b)

// or
// let a= 30
// let b= 50
// let c=60
// console.log(a>b || a<b)

// console.log(a>b  || a<b && a<b)



// bitwise
// 20
// 56

// 1 2 4 8 16 32  64 128 

// 0001 0100
// 0011 1000

// 0001 0000   16 -> and 
// 0011 1100   60 -> or

// 6

// 0110
//       0011
    //   console.log(6>>1)
            //   1100
            // console.log(6<<1)
     
// console.log(20|56)


// condition statment


// let money= 300000
// if (money>50000) {
//     console.log('activa')
// }


// let leaves= 7
// if (leaves>6) {
//     console.log('shimla')
// }

// let course='FSD'
// if (course=='DS') {
//     console.log('they can join the class')
// }
// else{
//     console.log('they can not join the class')
// }


// let weather='good'
// let activa=true
// if (weather=='good'&& activa) {
//     console.log('go to movie')
// }
// else{
//     console.log('not going to movie')
// }


// let Name=null
// if (Name) {
//     console.log('hello',Name)
// }
// else{
//     console.log('anomuos user')
// }

// let name='sayali'
// if (name) {
//     console.log('hello',name)
// }
// else{
//     console.log('anomuos user')
// }


// let money= 4000
// if (money>50000) {
//     console.log('activa')
// }else if (money>65000) {
//     console.log('iphone')
// }else if (money>4000) {
//     console.log('samunag')
// }else
// {
//     console.log('redmi')
// }

// let num1=50
// let num2=40
// if (num1>num2) {
//     console.log(num1,'is greter than ',num2)
// }else  {
//     console.log(num2,'is greter than ',num1)
// }

// let num1=20
// let num2=40
// if (num1>num2) {
//     console.log(`${num1} is greter than ${num2}`)
// }else  {
//     console.log(`${num1} is greter than ${num2}`)
// }

// trenery opreter

// console.log(num1>num2? "a":"b")
// console.log(num1>num2? `${num1} is greter than ${num2}`)


// let a=200
// let b=200
// let c=0
// if (a>b&& a>c) {
//     console.log("a is greter")
// }
// else if (b<a&&b>c) {
//     console.log("b is greter")
// }
// else  {
//     console.log(" c is greter")
// }

// nested loop

// if (a>b) {
//     if (a>c) {
//         console.log("a is greter")
//     }else{
//         console.log("c is greter")

//     }
// }else if(b>c) {
//         console.log("b is greter")
// }else if(c>b){
//         console.log("c is greter")
// }
// else if(a==b==c){
//         console.log("equal")

// }

// while

// let marks=20
// while (marks<30) {
//     console.log('your fail')
//     marks++
// }

// let i=20

// console.log(i++)
// console.log(i)
// console.log(++i)
// i=i+1

// let aa=10
// while (aa>5) {
//     console.log('hello')
//     aa--
// }


// // do while
// let i=5
// do{
//     console.log('hello')
//     i++
// }
// while (i<7)



// Array/






// writw a function that takes array and id as arguments and return that associated with the id

// let usersData =  [{
//   "id": 56,
//   "name": "Gloriana Allitt",
//   "email": "gallitt0@tumblr.com",
//   "gender": "Female",
//   "address": "PO Box 5459",
//   "department":"Human Resources",
//    "salary" :  25000
// }, {
//   "id": 2,
//   "name": "Trueman Tebboth",
//   "email": "ttebboth1@wikipedia.org",
//   "gender": "Male",
//   "address": "Room 191",
//   "department": "Human Resources",
//    "salary" :  35000
// }, {
//   "id": 3,
//   "name": "Rohan Kiraly",
//   "email": "rkiraly2@pbs.org",
//   "gender": "male",
//   "address": "PO Box 94670",
//   "department": "Human Resources",
//    "salary" :  20000
// }, {
//   "id": 4,
//   "name": "Jazmin Clausson",
//   "email": "jclausson3@apache.org",
//   "gender": "Female",
//   "address": "11th Floor",
//   "department": "Human Resources",
//    "salary" :  25000
// }]
// function finduser (data,gender){
//     for(let name of data )
//     console.log(name.name)
//     if(name.gender==gender)
//         return name
// }

// // getName(usersData,'female')

// let person=finduser(usersData)
// console.log(person)

// function getName (data,gender){
//     let arr=[]
//     for(let user of data ){
//     if(user.gender==gender){
//     total=total+ user.array
//     }
// }
// return total
// }
// console.log(usersData,'female')

// let marks =[23,5,45,96,32,45,41,23]
// let arr=[]
// for (let mark of marks){
//     arr.push(mark*mark)
// }
// console.log(arr)



// map
// let num=marks.map((a)=>{
//     return a*a
// })
// console.log(num)

// let num=marks.map((a)=>{
//     return a*2
// })
// console.log(num)


// let p=marks.filter((a)=>{
    
//     return a>33

// })
// console.log(p)


//  let newData=usersData.filter((a)=>{
//     return user.gender =='male'
// })
// console.log(newData)


// filterout user with salary gr th 50000


// let newData=usersData.filter(user=>user.gender=='male '&& user.salary>25000)
// console.log(newData)


let arr=[23,5,45,96,32,45,41,23]

let num=doubled.map((a)=>{
    return a*2
})
console.log(num)





const classSchdual = new Promise((res,rej)=>{

  let holiday =true
  if (holiday){
    rej("no class tommorrow")
  }
  else{
    res("class tomorrow")
  }
})
classSchdual
.then(()=>console.Log('success'))
.catch((err)=>console.Log('failed',error))
