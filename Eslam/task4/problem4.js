let arr = [1, 2, 3, 4, 5]

while (arr.length > 0) {
    let x = arr.shift()
    console.log(x)

    if (arr.length > 0) {
        x = arr.pop()
        console.log(x)
    }
}