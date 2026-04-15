// function showMessage(){
//     alert("this message is inside the function");
// }
// showMessage();

function sum(number1, number2){
    return number1 + number2;
}
console.log(sum(25,5));

function toCelsius(f){
    return (5/9) * (f-32);
}
console.log(toCelsius(54));

// // arrow function
// var arrowfunction = () => alert("hello world");
// arrowfunction();

function dsFunction(){
    var localvar = "DigitalSchool";
    alert(localvar);
}
dsFunction();
// alert(localvar);

function minutestosec(minute){
    return minute * 60;
}
console.log(minutestosec(10));

// objects
var car = {
    name:"Mercedes",
    color:"red",
    year:"2020",
    kilometers:0,
    startEngine : function(){
        alert("Vrroom!!!!!");
    },
    get getKilometers(){
        return this.kilometers;
    },
    set setKilometers(km){
        this.kilometers = km;
    }

};
alert(car.name);
alert(car['color']);
car.startEngine();

console.log(car.getKilometers);
car.setKilometers = 100;
console.log(car.getKilometers);



// ------------------------------------
// var computer = new Object();

// computer.name = "Lenovo";
// computer.CPU = "Intel core i7";
// computer.RAM = "16GB";
// computer.GPU = "Geforce GT730 2GB Dual DH HP";

// computer.type = function (){
//     return this.name + " , "+this.CPU+" , "+this.RAM+" , "+this.GPU;
// };

// delete computer.GPU;
// alert(computer.type());


function Computer(name,CPU,RAM,GPU){
    this.name = name;
    this.CPU = CPU;
    this.RAM = RAM;
    this.GPU = GPU;
}

var computer1 = new Computer("MacBook Pro" , "M1 8-core" , "8Gb" , "5600M GPU");

function Book(name,pages,author,paragraph){
    this.name = name;
    this.pages = pages;
    this.author = author;
    this.paragraph = paragraph;
}

var book1 = new Book("Romeo dhe zhulieta" , "500" , "Shekspiri" , "Thenie");
console.log(book1);