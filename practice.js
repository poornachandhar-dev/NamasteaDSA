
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


function x() {
    for(var i =1; i<=5; i++){

        function close(x){
            setTimeout(function(){
                console.log(x)
            }, x*1000);
        }
        close(i);
    }

    console.log("Namstea")
}
x();








