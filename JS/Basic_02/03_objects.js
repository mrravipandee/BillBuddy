// singleton
// Object.create


const mySymbol = Symbol("Hello");

//  object literal
const infoUser = {
    name: "veer",
    "full name": "Veer Choudhary",
    [mySymbol]: "Hii",
    age: 19,
    city: "Nashik",
    email: "imravipanday@gmail.com",
    userLogin: false,
    lastTimeloginDays: ["Monday", "Tuesday", "Friday"]
}

// access key values

console.log(infoUser.age); //usind dot opretor
console.log(infoUser["age"]); 
console.log(infoUser["full name"]);
console.log(infoUser[mySymbol]);


// change object value
infoUser.age = 20;

// freeze they value, cant change after this method.
// Object.freeze(infoUser);

infoUser.age = 19;
console.log(infoUser["age"]);

// 
infoUser.greeting = function() {
    console.log(`Hello User ${this["full name"]}`);
}

console.log(infoUser.greeting());