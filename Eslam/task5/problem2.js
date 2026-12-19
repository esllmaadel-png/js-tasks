function findNemo(sentence) {
    let words = sentence.split(" ")
    let index = words.indexOf("Nemo")

    if (index === -1) {
        return "I can't find Nemo"
    }

    return `I found Nemo at ${index + 1}!`
}
console.log(findNemo("I am finding Nemo !"))
console.log(findNemo("Nemo is me"))
console.log(findNemo("I Nemo am"))
