let person  = {
    name: "Ali",
    age : 30
}

let personString = JSON.stringify(person);
localStorage.setItem("person", personString);
let getDatafromStorage = localStorage.getItem("person");
let parsedPerson = JSON.parse(getDatafromStorage);
console.log(parsedPerson.name);

localStorage.removeItem("person");
console.log(localStorage.getItem("person"));