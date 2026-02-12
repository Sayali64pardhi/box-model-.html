// console.log("hello" );
// let a=20;
// console.log(a);


// data type of js
// 1 -- >primetive
// single value sort krta hai
// immuted  - > can not be modify aftre creation

// number - > all  no 
// string - > collection of carecter follwed by ''or ""
// boollaen - > ture or flase
// undefine - > jo defne nahi
// null - > jiska kuch pata nahi
// bigINT - > 2 charecter 52
// symboll - > uniqe


// 2..non primitive
// miltiple value
// mutable  .> can  be modify aftre creation 


// array 

// object
// set
// function


// premitive

// number
// let a=20;
// console.log(typeof a)

// let Name='sayali';
// Name="sayali pardhi"
// console.log(typeof Name)

// let A= true;
// console.log(typeof A)

// let b=null
// console.log(typeof b)

// let num=147852369n
// console.log(typeof num)

// let sym1=symbol('sayali')
// let sym2=symbol('sayali')
// console.log( sym1==sym2)

// non premitive
// array 

// push - > add from last
// pop - > remove from last
// shift - > remove from starat
// unshift - > add from starat

// let arr =[5,6,8,2,'sayali',true, null]
// arr[4]=5
// arr.push("hi")
// arr.pop()
// arr.shift()
// arr.unshift("vhh")
// console.log(arr)

// let laptop ={
//     color:"black",
//     price: 55000,
//     brand:"HP",
// }
// laptop.color="blue"
// laptop.brand="dell"
// laptop.RAM="16GB"
// laptop.price=50000
// console.log(laptop)

// let arr=[1,5,9,3,2,7,8]

// let numbers= new set (arr) 
// // console.log(numbers)
// // console.log(arr)
// let num = new set([5,8,6,2,4,9])
// num.add(8)
// console.log(num)

// function - > a block of resable code perform by special task
// function declaration
// function expression
// arrow function

// IIFE
// anonymous function

// function maggi(){
//     console.log("shop") 
//     console.log("boil watre")
//     console.log("masala")
//     console.log("serve")

// }
// maggi()

let maggi=function(){
    console.log("shop") 
    console.log("boil watre")
    console.log("masala")
    console.log("serve")

}
maggi()

let maggi=()=>{
    console.log("shop") 
    console.log("boil watre")
    console.log("masala")
    console.log("serve")

}
maggi()