// 1. Creating an Object
const person = {
    name: "Uma",
    age: 24,
    city: "Hyderabad"
};

console.log(person);


// 2. Accessing Object Properties
console.log(person.name);
console.log(person["age"]);


// 3. Updating Property
person.age = 25;

console.log(person);


// 4. Adding New Property
person.country = "India";

console.log(person);


// 5. Deleting Property
delete person.city;

console.log(person);


// 6. Number of Properties
const count = Object.keys(person).length;

console.log(count);


// 7. Object.keys()
console.log(Object.keys(person));


// 8. Object.values()
console.log(Object.values(person));


// 9. for...in Loop
for (let key in person) {
    console.log(key, person[key]);
}


// 10. in Operator
console.log("name" in person);
console.log("city" in person);


// 11. Object.assign()
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };

const merged = Object.assign({}, obj1, obj2);

console.log(merged);


// 12. Spread Operator
const student = {
    ...person,
    course: "JavaScript"
};

console.log(student);


// 13. Destructuring
const { name, age, country } = student;

console.log(name);
console.log(age);
console.log(country);


// 14. Nested Object
const employee = {
    id: 101,
    name: "Rahul",
    address: {
        city: "Hyderabad",
        state: "Telangana"
    }
};

console.log(employee.address.city);
console.log(employee.address.state);


// 15. Optional Chaining
console.log(employee.company?.name);


// 16. Object.freeze()
const car = {
    brand: "Audi",
    color: "Black"
};

Object.freeze(car);

car.color = "White";

console.log(car);


// 17. Object.seal()
const mobile = {
    brand: "Samsung",
    price: 30000
};

Object.seal(mobile);

mobile.price = 35000;

console.log(mobile);