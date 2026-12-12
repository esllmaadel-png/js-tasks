let arr = [1, 2, 3]

let lowestnum = arr[0]
let position = 0

for (let i = 1; i < arr.length; i++) {
    if (arr[i] < lowestnum) {
        lowestnum = arr[i]
        position = i
    }
}

console.log(lowestnum, position + 1)

arr = [5, 6, 2, 3, 2]

lowestnum = arr[0]
position = 0

for (let i = 1; i < arr.length; i++) {
    if (arr[i] < lowestnum) {
        lowestnum = arr[i]
        position = i
    }
}

console.log(lowestnum, position + 1)