// function findsmallestinarray(arr){

//     let smallest = Infinity

//     for(let i=0; i<arr.length; i++){
//         if(arr[i] < smallest){
//             smallest = arr[i]
//         }


//     }
//     return smallest
// }


// let arr = [1,4,5,3,8,6,7,1];
// let result = findsmallestinarray(arr)
// console.log(result)


// function findlargestinarray(arr){

//     let largest = -Infinity

//     for(let i=0; i<arr.length; i++){
//         if(arr[i] > largest){
//             largest = arr[i]
//         }


//     }
//     return largest
// }


// let arr = [1,4,5,3,8,6,7,1,56];
// let result = findlargestinarray(arr)
// console.log(result)







// function secondlargest(arr){

//     if(arr.length < 2){
//         return null
//     }


//     let firstlargest = -Infinity
//     let secondlargest = Infinity

//     for(let i=0; i< arr.length;i++){
//         if(arr[i] > firstlargest){

//         secondlargest = firstlargest

//         firstlargest = arr[i]
//         }
//         else if (arr[i] > secondlargest && arr[i] != firstlargest ){
//             secondlargest = arr[i]
//         }
//     }

//     return secondlargest
// }




//  let arr = [10,20,8,9,3,5,20,59,34,5,59]

//  let result = secondlargest(arr)

//  console.log(result)


 //Write a function that returns the count of digits in a number


// function countnumber(n){

//     if(n == 0) return 1;

//     let count = 0;

//     while(n > 0){

//         n = Math.floor(n/10)

//         count = count+1
//     }
//     return count

// }


// let n = 34563

// let result = countnumber(n)
// console.log(result)







//Palindram Nuber 

// function palindram(n){


//     let xcopy = n 
//     let rev =0 
//     while(n>0){
//         let rem = (n%10)
//         rev = (10* rev) + rem
//         n= Math.floor(n/10)
//     }

//     if(rev == xcopy){
//         return true
//     }

//     else{
//         return false
//     }

// }

// let num = 121
// let result = palindram(num)
// console.log(result)



// function reverse(n){

//     let nCopy = n
//     let rev = 0
//     n = Math.abs(n)

//     while(n>0){
//         let last = (n%10)
//         rev = (10* rev) + last
//         n= Math.floor(n/10)

//     }

//    return (nCopy < 0 )? -rev : rev
// }

//  let num = -121
//  let result = reverse(num)
//  console.log(result)


//Remove Duplication from sorted array  non-decreasing order [0,0,1,1,1,2,2,3,3,4]


// function duplicate(nums){

//     let x = 0;
//     for(let i=0;i<nums.length;i++){

//         if(nums[i] > nums[x]){
//             x=x+1
        
//             nums[x] = nums[i]
//         }

//     }

//     return x+1
// }


// let nums = [0,0,1,1,1,2,2,3,3,4]
// let result = duplicate(nums)
// console.log(result)







// function removeelements(nums,val){

//     let x = 0
//     for(let i = 0; i< nums.length; i++){

//         if(nums[i] != val){
//             nums[x] = nums[i]

//             x= x+1

//         }
//     }
//     return x

// }



// let nums = [3,1,6, 2, 3, 3, 4]

// let result = removeelements(nums,3)
// console.log(result)





// function reversestring(S){

//     let length = S.length
//     let halflength = Math.floor(length/2)
//     for(let i=0; i<halflength;i++){
//         let temp = S[i]
//         S[i] = S[length-1-i]
//         S[length-1-i] = temp
//     }
//     return S
// }

// let S = ["h","e","l","l","o"]

// let result = reversestring(S)
// console.log(result)


// function reverseString(S) {
//     let arr = S.split("");
    

//     let length = arr.length;
//     let halfLength = Math.floor(length / 2);

//     for (let i = 0; i < halfLength; i++) {
//         let temp = arr[i];
//         arr[i] = arr[length - 1 - i];
//         arr[length - 1 - i] = temp;
//     }
//     console.log(arr)
//     return arr.join("");
// }

// let S = "hello";

// let result = reverseString(S);
// console.log(result); 


// function buyandsellstack(prices){

//     let min = prices[0]
//     let maxprofit = 0
//     for(let i=1 ; i<prices.length;i++){
//         if(prices[i]-min > maxprofit){
//             maxprofit = prices[i]-min
//         }
//         if(prices[i] < min){
//             min = prices[i]
//         }
//     }
//     return maxprofit
// }




// let prices = [1, 3, 5, 7, 2, 8, 10]
// let result = buyandsellstack(prices)
// console.log(result)




// function moveZeros(nums){
//     let x=0
//     for(let i=0; i<nums.length; i++){
//         if(nums[i] !== 0){
//             nums[x] = nums[i]
//             x++
//         }
//     }
//     for(let i=x;i<nums.length;i++){
//         nums[i] = 0
//     }

//     return nums
// }


// let nums = [0, 1, 0, 3, 12]
// let result = moveZeros(nums)
// console.log(result)



// function max_consequtive_onces(nums){

//     let currcount = 0
//     let maxcount = 0
//     for(let i=0;i<nums.length;i++){

//         if(nums[i] == 1){
//             currcount++
//         }
//         else{
//             maxcount = Math.max(currcount,maxcount)
//             currcount =0
//         }
//     }

//     return Math.max(currcount,maxcount)

// }

// let nums = [1, 1, 0, 1, 1, 1]
// let result = max_consequtive_onces(nums)
// console.log(result)



// function missingnumber(nums){
//     let n = nums.length
//     let total_sum = n*(n+1)/2
    

//     let partialsum = 0
//     for(let i=0; i<n;i++){
//         partialsum=partialsum+nums[i]
//     }

//     return total_sum - partialsum

// }

// let nums = [9, 6, 4, 2, 3, 5, 7, 0, 1]
// let result = missingnumber(nums)
// console.log(result)

// function singlenumber(nums){

//     let hash = {}
//     for(let i=0; i<nums.length; i++){
//         if(!hash[nums[i]]){
//             hash[nums[i]] = 1
//         }
//         else{
//             hash[nums[i]]++
//         }
//     }

//     for(let i=0;i<nums.length;i++){
//         if(hash[nums[i]] == 1){
//             return nums[i]
//         }
//     }

// }
// let nums = [4,1,2,1,2]
// let result = singlenumber(nums)
// console.log(result)

// function singlenumber(nums){

//     let xor = 0

//     for(let i=0;i<nums.length;i++){

//         xor = xor^nums[i]
//     }
//     return xor 

// }


// let nums = [4,1,2,1,2]
// let result = singlenumber(nums)
// console.log(result)


//Fibonacci sequence


// var fib = function(n){

//     if(n<=1) return n;

//     return fib(n-1)+fib(n-2)
// }

// let ans = fib(10)
// console.log(ans)



// function linearSearch(arr, target){

//     for(let i=0; i<arr.length; i++){

//         if(arr[i] == target){

//             return i
//         }
//     }
//     return -1 
// }


// let arr= [4,9,1,0,2,3]
// let result = linearSearch(arr, 0)
// console.log(result)



// let nums = [-1,0,3,5,9,12]

// let target = 9

// let left = 0

// let right = nums.length - 1
// let result = -1;

// while(right >= left){

//     let middle = Math.floor((left+right)/2)

//     if(target == nums[middle]){
//         result = middle;
//         break;


//     }
//     else if (target < nums[middle]){

//         right = middle-1
//     }

//     else{
//         left = middle+1
//     }
// }

// console.log(result)


// let arr = [5,4,1,6,2]

// function bubblesort(arr){
//     let n = arr.length

//     for(let i=0; i< n-1; i++){

//         for(let j=0 ;j<n-i-1; j++){
//             if(arr[j] > arr[j+1]){
//                 let temp = arr[j]
//                 arr[j] = arr[j+1]
//                 arr[j+1] = temp
//             }
//         }
//     }

//     return arr 
// }

// let result = bubblesort(arr)
// console.log(result)


// function selectionSort(a){

//     let n = a.length
//     for(let i=0;i<n;i++){
//         let min = i
//         for(let j=i;j<n;j++){
//             if(a[j]<a[min]){
//                 min=j
//             }
//         }
//         let temp = a[i]
//         a[i] = a[min]
//         a[min] = temp
//     }

//     return arr
// }

// let arr = [7,1,5,4,3,2]

// let result = selectionSort(arr)
// console.log(result)

let arr = [7,1,5,0,4,3,2]

function insertionsort(a){
    let n = a.length

    for(let i=0;i<n; i++){

        let curr = a[i];
        let prev = i-1

        while(a[prev] > curr &&  prev >=0 ){
            a[prev+1] = a[prev]
            prev--;

        }
        a[prev+1] = curr


     

    }

return arr 

}

let result = insertionsort(arr)
console.log(result)



