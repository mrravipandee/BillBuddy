// dates

let date = new Date();
// console.log(date); //2023-10-01T11:14:57.068Z
// console.log(date.toISOString()); //2023-10-01T11:14:57.068Z
// console.log(date.toJSON()); //2023-10-01T11:14:57.068Z
// console.log(date.toDateString()); //Sun Oct 01 2023
// console.log(date.toLocaleDateString()); //10/1/2023
// console.log(date.toUTCString()); //Sun, 01 Oct 2023 11:14:57 GMT

let myFavDate = new Date(2023, 1, 17);
console.log(myFavDate.toDateString());

let myBirthDay = new Date(2004, 3, 18, 19, 17);
console.log(myBirthDay.toLocaleString());

console.log(date.getDate());
const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
console.log(daysOfWeek[date.getDay()]);
console.log(date.getFullYear());