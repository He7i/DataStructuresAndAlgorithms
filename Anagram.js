function validAnagram(first,second){
    if(first.split("").length !== second.split("").length){
        return false
    }
  // add whatever parameters you deem necessary - good luck!
  let firstLetters = {};
  let secondLetters = {};
  
  for(let letter of first){
      if(firstLetters[letter]){
          firstLetters[letter] +=1
      }else{
           firstLetters[letter] = 1
      }
  }

    for(let letter of second){
      if(secondLetters[letter]){
          secondLetters[letter] +=1
      }else{
           secondLetters[letter] = 1
      }
  }

  for(let letter in firstLetters){
      console.log("Letter",letter)
      console.log("First",firstLetters[letter])
      console.log("Second",secondLetters[letter])
      if(firstLetters[letter] !== secondLetters[letter]){
          return false
      }
  }
  return true
  
}