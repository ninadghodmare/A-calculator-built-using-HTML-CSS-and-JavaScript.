const clickSound1 = new Audio("mixkit-mouse-click-close-1113.wav");
// const clickSound2 = new Audio("mixkit-funny-squeaky-toy-hits-2813.wav");
// const clickSound3 = new Audio("mixkit-trombone-disappoint-744.wav");
// const clickSound4 = new Audio("mixkit-conference-audience-clapping-strongly-476.wav");

function playSound1 () {
    clickSound1.currentTime = 0;
    clickSound1.play();
}
// function playSound2 () {
//     clickSound2.currentTime = 0;
//     clickSound2.play();
// }
// function playSound3 () {
//     clickSound3.currentTime = 0;
//     clickSound3.play();
// }
// function playSound4 () {
//     clickSound4.currentTime = 0;
//     clickSound4.play();

//     setTimeout(() => {
//         clickSound4.pause();
//         clickSound4.currentTime = 0;
//     }, 3000);
// }
let input = document.getElementById("inp");
const seven = document.getElementById("seven")
seven.addEventListener("click", () => {
    playSound1()
    input.value += "7"
})
const eight = document.getElementById("eight")
eight.addEventListener("click", () => {
    input.value += "8"
    playSound1()
})
const nine = document.getElementById("nine")
nine.addEventListener("click", () => {
    input.value += "9"
    playSound1()
})
const four = document.getElementById("four")
four.addEventListener("click", () => {
    input.value += "4"
    playSound1()
})
const five = document.getElementById("five")
five.addEventListener("click", () => {
    input.value += "5"
    playSound1()
})
const six = document.getElementById("six")
six.addEventListener("click", () => {
    playSound1()
    input.value += "6"
})
const one = document.getElementById("one")
one.addEventListener("click", () => {
    playSound1()
    input.value += "1"
})
const two = document.getElementById("two")
two.addEventListener("click", () => {
    playSound1()
    input.value += "2"
})
const three = document.getElementById("three")
three.addEventListener("click", () => {
    playSound1()
    input.value += "3"
})
const zero = document.getElementById("zero")
zero.addEventListener("click", () => {
    playSound1()
    input.value += "0"
})
const dot = document.getElementById("dot")
dot.addEventListener("click", () => {
    playSound1()
    input.value += "."
})

const add = document.getElementById("add")
add.addEventListener("click", () => {
    playSound1()
    let lastChar = input.value[input.value.length - 1];

    if (lastChar !== "+" &&
        lastChar !== "-" &&
        lastChar !== "*" &&
        lastChar !== "/") {

        input.value += "+";
    }
})
const sub = document.getElementById("sub")
sub.addEventListener("click", () => {
    playSound1()
    let lastChar = input.value[input.value.length - 1];

    if (lastChar !== "+" &&
        lastChar !== "-" &&
        lastChar !== "*" &&
        lastChar !== "/") {

        input.value += "-";
    }
})
const mul = document.getElementById("mul")
mul.addEventListener("click", () => {
    playSound1()
    let lastChar = input.value[input.value.length - 1];

    if (lastChar !== "+" &&
        lastChar !== "-" &&
        lastChar !== "*" &&
        lastChar !== "/") {

        input.value += "*";
    }
})
const div = document.getElementById("div")
div.addEventListener("click", () => {
    playSound1()
    let lastChar = input.value[input.value.length - 1];

    if (lastChar !== "+" &&
        lastChar !== "-" &&
        lastChar !== "*" &&
        lastChar !== "/") {

        input.value += "/";
    }
})
const clear = document.getElementById("clear")
clear.addEventListener("click", () => {
    input.value = ""
    playSound1()
})
const remove = document.getElementById("remove")
remove.addEventListener("click", () => {
    input.value = input.value.slice(0, -1)
    playSound1()
})
const enter = document.getElementById("enter")
enter.addEventListener("click", () => {
    playSound1()
    input.value += " = " + eval(input.value);
})

// console.log(input.value.length)
