const arr = [1, 2, 3, 4, 5];
const friends = ["radhe", "krishn", "nitesh", "yash"];

const arr1 = new Array(1, 3, 5);
// console.log(arr1[1]);

// array method

arr.push(8);
arr.push(9);
arr.pop(); // remove last element of array.
// console.log(arr);

arr.unshift(9); // add element at first position 
arr.shift(); // remove first element of array.
// console.log(arr);

console.log(arr.includes(8)); // check inside array value have or not.
console.log(arr.indexOf(3)); // print index of value

const newArr = arr.join();
// console.log(newArr);

const myarr = friends.slice(1, 3);
console.log(myarr);

console.log(friends.splice(1, 1));