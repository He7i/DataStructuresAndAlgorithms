function countUniqueValues(sortedArr){
    if(sortedArr.length === 0){
        return 0
    }
  // add whatever parameters you deem necessary - good luck!
    let i = 0;
    let j = 1;
    let count = 1;
    while(j < sortedArr.length){
        let curr = sortedArr[i]
        let compare = sortedArr[j]
        console.log(curr,compare)
        if(curr !== compare){
            console.log("Count increase")
            count += 1
            i++
            
        }else{
            i = j
            j++
        }
    } 
    console.log("COunt",count)
    return count
  
}

console.log(countUniqueValues([-2,-1,-1,0,1]))