// ============================================================
// JavaScript Beginner Exercises - Solutions
// ============================================================


// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"

function reverseString(str) {
    var reversed = "";
    for (var i = str.length - 1; i >= 0; i--) {
        reversed = reversed + str[i];
    }
    return reversed;
}

var result1 = reverseString("javascript");
console.log("1. Reverse a String:");
console.log(result1);


// ============================================================
// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

function isPalindrome(str) {
    var reversed = "";
    for (var i = str.length - 1; i >= 0; i--) {
        reversed = reversed + str[i];
    }
    var same = true;
    for (var i = 0; i < str.length; i++) {
        if (str[i] != reversed[i]) {
            same = false;
        }
    }
    return same;
}

console.log("\n2. Palindrome Check:");
console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));


// ============================================================
// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9

function findMax(arr) {
    var max = arr[0];
    for (var i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

console.log("\n3. Find the Maximum Number in an Array:");
console.log(findMax([1, 5, 3, 9, 2]));


// ============================================================
// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120

function factorial(n) {
    var total = 1;
    for (var i = 1; i <= n; i++) {
        total = total * i;
    }
    return total;
}

console.log("\n4. Factorial Calculation:");
console.log(factorial(5));


// ============================================================
// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)

function isPrime(num) {
    if (num <= 1) {
        return false;
    }
    for (var i = 2; i < num; i++) {
        if (num % i == 0) {
            return false;
        }
    }
    return true;
}

console.log("\n5. Prime Number Check:");
console.log(isPrime(7));
console.log(isPrime(10));


// ============================================================
// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

function removeDuplicates(arr) {
    var newArr = [];
    for (var i = 0; i < arr.length; i++) {
        var found = false;
        for (var j = 0; j < newArr.length; j++) {
            if (arr[i] == newArr[j]) {
                found = true;
            }
        }
        if (found == false) {
            newArr[newArr.length] = arr[i];
        }
    }
    return newArr;
}

console.log("\n6. Remove Duplicates from an Array:");
console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));


// ============================================================
// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55

function findMissing(arr) {
    var total = 0;
    for (var i = 1; i <= 100; i++) {
        total = total + i;
    }
    var arrTotal = 0;
    for (var i = 0; i < arr.length; i++) {
        arrTotal = arrTotal + arr[i];
    }
    return total - arrTotal;
}

// build test array: 1 to 100 except 55
var testArr = [];
for (var x = 1; x <= 100; x++) {
    if (x != 55) {
        testArr[testArr.length] = x;
    }
}

console.log("\n7. Find the Missing Number in a Sequence:");
console.log(findMissing(testArr));


// ============================================================
// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"

function capitalizeWords(sentence) {
    var upper = {
        'a': 'A', 'b': 'B', 'c': 'C', 'd': 'D', 'e': 'E', 'f': 'F',
        'g': 'G', 'h': 'H', 'i': 'I', 'j': 'J', 'k': 'K', 'l': 'L',
        'm': 'M', 'n': 'N', 'o': 'O', 'p': 'P', 'q': 'Q', 'r': 'R',
        's': 'S', 't': 'T', 'u': 'U', 'v': 'V', 'w': 'W', 'x': 'X',
        'y': 'Y', 'z': 'Z'
    };

    var result = "";
    var newWord = true;

    for (var i = 0; i < sentence.length; i++) {
        if (sentence[i] == " ") {
            result = result + " ";
            newWord = true;
        } else if (newWord == true) {
            if (upper[sentence[i]] != undefined) {
                result = result + upper[sentence[i]];
            } else {
                result = result + sentence[i];
            }
            newWord = false;
        } else {
            result = result + sentence[i];
        }
    }
    return result;
}

console.log("\n8. Capitalize the First Letter of Each Word:");
console.log(capitalizeWords("hello world from javascript"));


// ============================================================
// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false

function isAnagram(str1, str2) {
    if (str1.length != str2.length) {
        return false;
    }
    var count = {};
    for (var i = 0; i < str1.length; i++) {
        var ch = str1[i];
        if (count[ch] == undefined) {
            count[ch] = 0;
        }
        count[ch] = count[ch] + 1;
    }
    for (var i = 0; i < str2.length; i++) {
        var ch = str2[i];
        if (count[ch] == undefined || count[ch] == 0) {
            return false;
        }
        count[ch] = count[ch] - 1;
    }
    return true;
}

console.log("\n9. Anagram Check:");
console.log(isAnagram("listen", "silent"));
console.log(isAnagram("hello", "world"));


// ============================================================
// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]

function chunkArray(arr, size) {
    var result = [];
    var i = 0;
    while (i < arr.length) {
        var chunk = [];
        for (var j = 0; j < size && i < arr.length; j++) {
            chunk[chunk.length] = arr[i];
            i++;
        }
        result[result.length] = chunk;
    }
    return result;
}

console.log("\n10. Chunk an Array:");
console.log(chunkArray([1, 2, 3, 4, 5, 6, 7], 3));


// ============================================================
// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]

function findPair(arr, target) {
    for (var i = 0; i < arr.length; i++) {
        for (var j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] == target) {
                return [arr[i], arr[j]];
            }
        }
    }
    return null;
}

console.log("\n11. Find a Pair of Numbers that Sum to a Target Value:");
console.log(findPair([10, 5, 2, 7, 8, 3], 10));


// ============================================================
// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]

function rotateLeft(arr, n) {
    var result = [];
    for (var i = n; i < arr.length; i++) {
        result[result.length] = arr[i];
    }
    for (var i = 0; i < n; i++) {
        result[result.length] = arr[i];
    }
    return result;
}

console.log("\n12. Rotate an Array to the Left:");
console.log(rotateLeft([1, 2, 3, 4, 5], 2));


// ============================================================
// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]

function findIntersection(arr1, arr2) {
    var result = [];
    for (var i = 0; i < arr1.length; i++) {
        for (var j = 0; j < arr2.length; j++) {
            if (arr1[i] == arr2[j]) {
                var alreadyIn = false;
                for (var k = 0; k < result.length; k++) {
                    if (result[k] == arr1[i]) {
                        alreadyIn = true;
                    }
                }
                if (alreadyIn == false) {
                    result[result.length] = arr1[i];
                }
            }
        }
    }
    return result;
}

console.log("\n13. Find the Intersection of Two Arrays:");
console.log(findIntersection([1, 2, 3, 4], [3, 4, 5, 6]));


// ============================================================
// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }

function charFrequency(str) {
    var freq = {};
    for (var i = 0; i < str.length; i++) {
        var ch = str[i];
        if (freq[ch] == undefined) {
            freq[ch] = 0;
        }
        freq[ch] = freq[ch] + 1;
    }
    return freq;
}

console.log("\n14. Count Character Frequency in a String:");
console.log(charFrequency("hello"));


// ============================================================
// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]

function flatten(arr) {
    var result = [];
    for (var i = 0; i < arr.length; i++) {
        if (arr[i] instanceof Array) {
            var inner = flatten(arr[i]);
            for (var j = 0; j < inner.length; j++) {
                result[result.length] = inner[j];
            }
        } else {
            result[result.length] = arr[i];
        }
    }
    return result;
}

console.log("\n15. Flatten a Nested Array:");
console.log(flatten([1, [2, 3], [4, [5, 6]]]));


// ============================================================
// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"

function longestWord(sentence) {
    var words = [];
    var word = "";
    for (var i = 0; i <= sentence.length; i++) {
        if (i == sentence.length || sentence[i] == " ") {
            if (word.length > 0) {
                words[words.length] = word;
                word = "";
            }
        } else {
            word = word + sentence[i];
        }
    }
    var longest = words[0];
    for (var i = 1; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }
    return longest;
}

console.log("\n16. Find the Longest Word in a Sentence:");
console.log(longestWord("The quick brown fox jumped over the lazy dog"));


// ============================================================
// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'

function mostFrequent(arr) {
    var freq = {};
    for (var i = 0; i < arr.length; i++) {
        if (freq[arr[i]] == undefined) {
            freq[arr[i]] = 0;
        }
        freq[arr[i]] = freq[arr[i]] + 1;
    }
    var maxCount = 0;
    var maxElem = arr[0];
    for (var i = 0; i < arr.length; i++) {
        if (freq[arr[i]] > maxCount) {
            maxCount = freq[arr[i]];
            maxElem = arr[i];
        }
    }
    return maxElem;
}

console.log("\n17. Find the Most Frequent Element in an Array:");
console.log(mostFrequent([1, 2, 3, 2, 2, 4, 5, 2]));
console.log(mostFrequent(['a', 'b', 'c', 'a', 'b', 'a']));


// ============================================================
// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)

function sortByAge(people) {
    var arr = people;
    for (var i = 0; i < arr.length; i++) {
        for (var j = 0; j < arr.length - 1 - i; j++) {
            if (arr[j].age > arr[j + 1].age) {
                var temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}

console.log("\n18. Sort an Array of Objects by a Property:");
console.log(sortByAge([{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]));


// ============================================================
// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)

function firstNonRepeating(str) {
    var count = {};
    for (var i = 0; i < str.length; i++) {
        var ch = str[i];
        if (count[ch] == undefined) {
            count[ch] = 0;
        }
        count[ch] = count[ch] + 1;
    }
    for (var i = 0; i < str.length; i++) {
        if (count[str[i]] == 1) {
            return str[i];
        }
    }
    return null;
}

console.log("\n19. Find the First Non-Repeating Character:");
console.log(firstNonRepeating("swiss"));
console.log(firstNonRepeating("aabbcc"));


// ============================================================
// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

function symmetricDiff(arr1, arr2) {
    var result = [];

    for (var i = 0; i < arr1.length; i++) {
        var found = false;
        for (var j = 0; j < arr2.length; j++) {
            if (arr1[i] == arr2[j]) {
                found = true;
            }
        }
        if (found == false) {
            result[result.length] = arr1[i];
        }
    }

    for (var i = 0; i < arr2.length; i++) {
        var found = false;
        for (var j = 0; j < arr1.length; j++) {
            if (arr2[i] == arr1[j]) {
                found = true;
            }
        }
        if (found == false) {
            result[result.length] = arr2[i];
        }
    }

    return result;
}

console.log("\n20. Symmetric Difference of Two Arrays:");
console.log(symmetricDiff([1, 2, 3], [3, 4, 5]));
