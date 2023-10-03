const marvel_heros = ["Thor", "Iron-man", "Spider-man"];
const dc_heros = ["Bat-man", "Flash"];

marvel_heros.push(dc_heros);

// console.log(marvel_heros);
// console.log(marvel_heros[3][0]);

const allHeros = marvel_heros.concat(dc_heros);
// console.log(allHeros);

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]];
// console.log(another_array);
const real_another_array = another_array.flat(Infinity); // merge all array in single array.
// console.log(real_another_array);

console.log(Array.isArray("Ravi")); // check array or not
console.log(Array.from("Ravi")); // make string array
console.log(Array.from({name: "veer"})); // they give [] array, because we told her 'kisko array banana hai key or value'.

// convert variables into array

let var1 = 20;
let var2 = 30;
let var3 = "hii";

console.log(Array.of(var1, var2, var3)); // we cant also used Array.from()
const newArray = Array.from([var1, var2, var3]);
console.log(newArray);