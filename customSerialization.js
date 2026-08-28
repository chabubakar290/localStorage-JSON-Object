let person = {
    name : "Ali",
    age : 30
};
let personString = person.name + "," + person.age;
console.log(personString);
let parts = personString.split(",");

let newPerson = {
    name : parts[0],
    age : Number(parts[1])
}

console.log(newPerson);