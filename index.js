const student = {
    fullName: "Ali khan",
    age: 16
};

const {fullName: naam, city = "karachi"} = student;

console.log(naam);
console.log(city);

const user = {
    id: 101,
    details: {
        country: "pakistan",
        hobby: "cricket"
        
    
    }
}

const { detail: {country} } = user;
console.log(country);

const colors1 = ["red", "Green"];
const colors2 = ["blue", "yellow"];

const allcolor = [...colors1, ...colors2, "purple"];
console.log(allcolor);

const oldphone = { brand: "samsung", model: "S21"};

const newPhone = { ...oldphone, model: "S24", color: "white", brand};

function packingItem(item1, item2, ...baqisaaman) {
    console.log("main item:", item1, "aur", item2);
    console.log("bacha kuch saaman (reset array)", baqisaaman);
}

packingItem("laptop", "mobile", "charger", "mouse");

const product = "laptop";
const price = 50000;

console.log(`Aapne ${product} kharida hai jiski keemat Rs.${price} hai.`)


export const add = (a, b) => a + b;
export const multiply = (a, b) => a * b;

const studentprofile = {
    name: "sana",
    address: {city: "lahore"},
    skill: ["html", "css"]
}

const studentprofile = {
    name: "sana",
    address: { city: "lahore" },
    skill: ["html", "css"]
};

// Destructuring
const {
    name,
    address: { city },
    skill
} = studentprofile;

// Spread operator se bootstrap add karna
const updatedSkills = [...skill, "bootstrap"];

console.log(name);         // sana
console.log(city);         // lahore
console.log(updatedSkills); // ["html", "css", "bootstrap"]