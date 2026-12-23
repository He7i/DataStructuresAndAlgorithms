// Write a function called power which accepts a 
// base and an exponent. The function should 
// return the power of the base to the exponent. 
// This function should mimic the functionality of
//  Math.pow()  
// - do not worry about negative bases and exponents.
function power(base,exponent){ 
    if(exponent === 0){
        return 1
    }else{
        return base * power(base,exponent-1)
    }
   
}

// Write a function factorial which accepts a 
// number and returns the factorial of that number.
//  A factorial is the product of an integer and all 
//  the integers below it; e.g., factorial four ( 4! )
//   is equal to 24, because 4 * 3 * 2 * 1 equals 24. 
//    factorial zero (0!) is always 1.
function factorial(number){
    console.log("Number",number)
    if(number === 0){
        return
    }
   if(number === 1){
       return 1
   }
   return number * factorial(number -1)
}


// Write a function called productOfArray which
//  takes in an array of numbers and returns
//   the product of them all
function productOfArray(arr){
    if (arr.length == 0){
        return 1
    }
 
    return arr[0] * productOfArray(arr.slice(1))
}

// Write a function called recursiveRange which 
// accepts a number and adds up all the numbers 
// from 0 to the number passed to the function 
function recursiveRange(number){
    if (number == 0){
        return 0
    }

    return number + recursiveRange(number-1)
}
// Write a recursive function called fib which 
// accepts a number and returns the nth number 
// in the Fibonacci sequence. Recall that the
//  Fibonacci sequence is the sequence of whole 
//  numbers 1, 1, 2, 3, 5, 8, ... which starts
//   with 1 and 1, and where every number 
//   thereafter is equal to the sum of the 
//   previous two numbers.
function fib(n){
    // Base case: the 1st and 2nd numbers are both 1
    if(n <= 2){
        return 1
    }
    // Recursive case: each number is the sum of the two before it
    return fib(n - 1) + fib(n - 2)
}
