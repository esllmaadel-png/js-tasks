function bomb(str) {
    if (str.includes("bomb")) {
        return "Duck!!!";
    } else {
        return "There is no bomb, relax.";
    }
}

console.log(bomb("There is a bomb."))
console.log(bomb("Hey, did you think there is a bomb?"))
console.log(bomb("This goes boom!!!"))