function power(base,exponent){ 
    if(exponent === 0){
        return 1
    }else{
        return base * power(base,exponent-1)
    }
   
}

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



function productOfArray(arr){
    if (arr.length == 0){
        return 1
    }
 
    return arr[0] * productOfArray(arr.slice(1))
}


function recursiveRange(number){
    if (number == 0){
        return 0
    }

    return number + recursiveRange(number-1)
}

function fib(n){
    // Base case: the 1st and 2nd numbers are both 1
    if(n <= 2){
        return 1
    }
    // Recursive case: each number is the sum of the two before it
    return fib(n - 1) + fib(n - 2)
}
