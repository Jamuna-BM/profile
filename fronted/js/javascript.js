// console.log("Hello java script")
// // //variables
// console.log("Hello java script")
// //variables
// let age=20;// integer which is used to numbers.
// console.log(age)
// String="hello";
// console.log(String)
// BigInt=1234456788909746;
// console.log(BigInt)
// //undefine
// var Name="jamuna";
// console.log(Name)
// var Name1="jalajakshi Reddy"
// console.log( Name1)

// //function
// function generateWelcomeMessage(Name) {
//     return "welcome, "+ Name + "! Good morning";
// }
// let welcome_message=generateWelcomeMessage(Name);
// console.log(welcome_message)
// let addage=age+2;
// let subage=age-2;
// let mulage=age*2;
// let divage=age/2;
// console.log(addage)
// console.log(subage)
// console.log(mulage)
// console.log(divage)

// //
// function area(length,width) {
//     return  length* width 
// }
// let  result=area(3,8);
// console.log(result);

// function factorial(num)
//    for(let i=1;i<num;i++){
//      factorial=factorial*i;
// }
// console.log(factorial)
// factorial(5)


// function add(a,b){
//     return a+b;
// }
// function sub(a,b){
//     return a-b;
// }
// function div(a,b){
//     return a/b;
// }
// function mult(a,b){
// if(b==0){
//     return "cannot divide by zero";
// }    


//     return a*b;
// }

// console.log(add(5,8));
// console.log(sub(8,5));
// console.log(div(8,5));
// console.log(mult(8,5));
// function compound(p,r,t,n){
//     return p*(1+r/n)^(n*t);
// }
//console.log(compound(100,6,6,3))

// let input1 = prompt("enter a number");
// console.log(input1);
// //if conditions
// age=21
// if(age>=18){
//     console.log("you are elgibile")
// } else{
//     console.log("you are not elgible")
// }
// a=10;
// b=20;
// operator="+";
// if (operator==="+"){
//     console.log( a+b)
// }
//  else if(operator==="-"){
//    console.log( a-b)
// }    
//  else if(operator==="*"){
//     console.log( a*b)
// }
// else if (operator==="/"){
//  console.log( a/b)
// }

let distance = 19.5;
console.log("Total Price = ₹" + calculatePrice(distance));


function calculateFare(distance) {
    let fare = 0;

    // First 4 km = 30
    if (distance <= 4) {
        return 30;
    }
    fare += 30;
    distance -= 4;

    // Next 5 km = 10
    if (distance <= 5) {
        return fare + 10;
    }
    fare += 10;
    distance -= 5;

    // Next 10 km = 15
    if (distance <= 10) {
        return fare + 15;
    }
    fare += 15;
    distance -= 10;

    // Beyond that = 20 per km
    fare += distance * 20;

    return fare;
}

let total = calculateFare(19.5);
console.log("Total Fare = ₹" + calculateFarelatePrice(distance));

