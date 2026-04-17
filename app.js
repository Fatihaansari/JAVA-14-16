//Problem 10
let studentsScores = [320, 230, 480, 120];
document.writeln(`Scores of Students : ${studentsScores} <br>`);

let sortScores = studentsScores.sort();
document.writeln(`Ordered Scores of Students : ${sortScores} <hr>`);


//Problem 11
let citiesNames = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
let selectedCities = citiesNames.slice(2, 4);

document.writeln(`Cities list:</h3> ${citiesNames} <br>`);
document.writeln(`Selected cities list:</h3> ${selectedCities} <hr>`);


//Problem 12
let arr = ["This ", "is ", "my ", "cat"];
document.writeln(`${arr} <br>`);

let newArr = arr.join("");
document.writeln(`${newArr} <hr>`);


//Problem 13
let devices = [];

devices.push("keyboard");
devices.push("mouse");
devices.push("printer");
devices.push("monitor");

document.writeln(`<h3>Devices:</h3> ${devices} <br>`);

document.writeln(`<b>Out:</b> <br> ${devices.shift()} <br>`);
document.writeln(`<b>Out:</b> <br> ${devices.shift()} <br>`);
document.writeln(`<b>Out:</b> <br> ${devices.shift()} <br>`);
document.writeln(`<b>Out:</b> <br> ${devices.shift()} <hr>`);


//Problem 14
let devices2 = [];

devices2.push("keyboard");
devices2.push("mouse");
devices2.push("printer");
devices2.push("monitor");

document.writeln(`<h3>Devices:</h3> ${devices2} <br>`);

document.writeln(`<b>Out:</b> <br> ${devices2.pop()} <br>`);
document.writeln(`<b>Out:</b> <br> ${devices2.pop()} <br>`);
document.writeln(`<b>Out:</b> <br> ${devices2.pop()} <br>`);
document.writeln(`<b>Out:</b> <br> ${devices2.pop()} <hr>`);


//Problem 15
let phones = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

document.writeln(`<h3>Select Phone Manufacturer:</h3>`);
document.writeln(`<select>`);

document.writeln(`<option>${phones[0]}</option>`);
document.writeln(`<option>${phones[1]}</option>`);
document.writeln(`<option>${phones[2]}</option>`);
document.writeln(`<option>${phones[3]}</option>`);
document.writeln(`<option>${phones[4]}</option>`);
document.writeln(`<option>${phones[5]}</option>`);

document.writeln(`</select>`);