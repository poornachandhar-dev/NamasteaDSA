
//closures 
//function along with lexical scope bundle togeather forms closure


// function x() {
//     var a=7
//     function y(){
//         console.log(a)
//     }

//     return y;
// }

// var z = x()
//console.log(z)

// z();




// function x() {
//     var i = 1;
//     setTimeout(function(){
//         console.log(i)

//     },5000)

//     console.log("Namastea")
// }

// x()



// function x(){
//     for(let i=1; i<=5; i++){
//         setTimeout(function() {
//             console.log(i)
//         }, i*1000);
//     }

//     console.log("poorna")
// }

// x();


// function x() {
//     for(var i =1; i<=5; i++){

//         function close(x){
//             setTimeout(function(){
//                 console.log(x)
//             }, x*1000);
//         }
//         close(i);
//     }

//     console.log("Namstea")
// }
// x();



// function outest(){
//     var c = 20;
//     function outer(b){

//         function inner(){
//             console.log(a,b,c)

//         }
//         let a = 10;
//         return inner;
//     }
//     return outer;
// }

// var close = (outest())("helloworld")
// close();




// function counter (){

//     var count=0
//     return function incrementCounter(){
//         count++
//         console.log(count)
//     }
// }

// var counter1 = counter()
// counter1()
// counter1()

// function counter(){
//     var count = 0;
//     this.incrementcounter = function(){
//         count++;
//         console.log(count)
//     }
//     this.decrementcounter = function(){
//         count--;
//         console.log(count);
//     }
// }

// var counter1 = new counter();
// counter1.incrementcounter();
// counter1.incrementcounter();
// counter1.decrementcounter();



// Function without a name is called Anonymous Function 

//1) Function statement 

function a(){
    console.log("a called");
}

a()

// 2) Function Expression 

var b = function (){
    console.log("b called")
}
b()

var b = function(p){
    console.log(p)
}

function xyz(){

}

b(xyz);

// Named function Expression 

var b = function xyz(){
    console.log("b called")
}

b()


//First class Functions

// ->  Ability to use Functions as values is known as First class Functions or we can return a function


// var b = function(param1){
//     console.log(param1)
// }

// b(function(){

// });


// var b = function (par1){
//     return function(){

//     }
// }

// var ans=b();
// console.log(ans)


console.log("Answer Questions")




















