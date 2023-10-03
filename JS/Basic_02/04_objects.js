// singleton
// const tinderUser = new Object();

const tinderUser = {}

tinderUser.id = "1122a1";
tinderUser.name = "Ravi Pandey";

// console.log(tinderUser);

const regularUser = {
    email: "imravipanday@gmail.com",
    address: {
        home: {
            zipCode: "422010",
            city: "Nashik"
        },
        business: {
            zipCode: "422007",
            city: "Nashik"
        }
    }
}
// console.log(regularUser.address.home.city);

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}
const obj4 = {5: "a", 6: "b"}
// const obj3 = { obj1, obj2 }
// const obj3 = Object.assign({}, obj1, obj2, obj4);


const obj3 = {...obj1, ...obj2}
// console.log(obj3);

users[1].email
// console.log(tinderUser);

// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));

// console.log(tinderUser.hasOwnProperty('isLoggedIn'));

const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh"
}

// course.courseInstructor
const {courseInstructor: instructor} = course;
// console.log(courseInstructor);
console.log(instructor);