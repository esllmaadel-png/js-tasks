function freeShipping(order) {
    let total = 0
    for (let item in order) {
        total = total + order[item];
    }
    return total > 50
}

console.log(freeShipping({ "Shampoo": 5.99, "Rubber Ducks": 15.99 }))
console.log(freeShipping({ "Flatscreen TV": 399.99 }))
console.log(freeShipping({ "Monopoly": 11.99, "Secret Hitler": 35.99, "Bananagrams": 13.99 }))