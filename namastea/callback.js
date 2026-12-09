setTimeout(function () {
    console.log("timer")

}, 5000);

function x(y){
    console.log("x")
    y()

}

x(function y(){
    console.log("y")
});



function attachEventListeners() {
    let count = 0
    document.getElementById("clickme").addEventListener("click", function xyz(){
        console.log("Butted clicked", ++count)
    })
}

attachEventListeners();


function singlenumber(nums){

    let hash = {}
    for(let i=0; i<nums.length; i++){
        if(!hash[nums[i]]){
            hash[nums[i]] = 1
        }
        else{
            hash[nums[i]]++
        }
    }

    for(let i=0;i<nums.length;i++){
        if(hash[nums[i]] == 1){
            return nums[i]
        }
    }

}

let nums = [4,1,2,1,2]
let result = singlenumber(nums)
console.log(result)