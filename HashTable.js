class HashTable {
  constructor(size = 7) {
    this.dataMap = new Array(size);
  }

  _hash(key) {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash = (hash + key.charCodeAt(i) * 23) % this.dataMap.length;
    }
    return hash;
  }

  set(key, value) {
    let index = this._hash(key);
    if (!this.dataMap[index]) {
      this.dataMap[index] = [];
    }
    this.dataMap[index].push([key, value]);
    return this;
  }

  get(key) {
    let index = this._hash(key);
    if (this.dataMap[index]) {
      for (let i = 0; i < this.dataMap[index].length; i++) {
        if (this.dataMap[index][i][0] === key) {
          return this.dataMap[index][i][1];
        }
      }
    }
    return undefined;
  }

  keys() {
    let allKeys = [];
    for (let i = 0; i < this.dataMap.length; i++) {
      if (this.dataMap[i]) {
        for (let j = 0; j < this.dataMap[i].length; j++) {
          allKeys.push(this.dataMap[i][j][0]);
        }
      }
    }
    return allKeys;
  }

  itemInCommon(arr1, arr2) {
    let obj = {};
    for (let i = 0; i < arr1.length; i++) {
      obj[arr1[i]] = true;
    }
    for (let j = 0; i < arr2.length; j++) {
      if (obj[arr2[j]]) return true;
    }
    return false;
  }

  findDuplicates(arr1) {
    if (arr1.length === 0) return [];
    let obj = {};
    let duplicates = [];
    for (let i = 0; i < arr1.length; i++) {
      if (obj[arr1[i]]) {
        duplicates.push(arr1[i]);
      } else {
        obj[arr1[i]] = 1;
      }
    }
    return duplicates;
  }
}

function firstNonRepeatingChar(value) {
  if (value === "") return null;
  let reps = {};
  for (let i = 0; i < value.split("").length; i++) {
    if (reps[value[i]]) {
      reps[value[i]] = reps[value[i]] + 1;
    } else {
      reps[value[i]] = 1;
    }
  }

  for (const [key, value] of Object.entries(reps)) {
    if (value === 1) {
      return key;
    }
  }
  return null;
}
function groupAnagrams(words) {
  let annagrams = {};
  let currGroup = [];
  for (let i = 0; i < words.length; i++) {
    currGroup = [];
    let currWord = words[i].split("").sort().join("");
    if (!annagrams[currWord]) {
      annagrams[currWord] = [words[i]];
    } else {
      if (annagrams[currWord].indexOf(words[i]) == -1) {
        annagrams[currWord].push(words[i]);
      }
    }
  }
  console.log(Object.values(annagrams));
  return Object.values(annagrams);
}

function twoSum(nums, target) {
  if (nums.length === 0 || nums.length === 1) return [];
  let answer = null;
  for (let i = 0; i < nums.length; i++) {
    for (let j = 0; j < nums.length; j++) {
      if (j !== i) {
        if (nums[i] + nums[j] === target) {
          answer = [i, j];
          return answer;
        }
      }
    }
  }
  return [];
}

function removeDuplicates(nums) {
  let unique = new Set(nums);

  return Array.from(unique);
}

function hasUniqueChars(arr) {
  let unique = new Set(arr);

  if (unique.size === arr.length) {
    return true;
  }
  return false;
}

// function that takes in two lists of numbers (arr1 and arr2)
// and a target number (target).
// The function should find all pairs where one number
// from arr1 and one number from arr2 sum up to the target number.
function findPairs(arr1, arr2, target) {
  let pairs = [];
  for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] + arr2[j] === target) {
        pairs.push([arr1[i], arr2[j]]);
      }
    }
  }
  return pairs;
}

//return the length of the longest consecutive sequence of numbers in the list.
function longestConsecutiveSequence(arr) {
  if (arr.length === 0) return 0;
  if (arr.length === 1) return 1;
  arr = arr.sort((a, b) => a - b);
  let longest_arr = 0;
  let longest = 1;
  for (let i = 1; i < arr.length; i++) {
    let before = arr[i - 1];
    let next = arr[i];
    if (before + 1 === next) {
      longest = longest + 1;
    } else {
      if ((longest) => longest_arr) {
        longest_arr = longest;
      }
      longest = 0;
      break;
    }
    longest_arr = longest;
  }

  return longest_arr;
}
