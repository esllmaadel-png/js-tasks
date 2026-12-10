let arr = [[5, 6], [10, 4], [4, 9]]
for (let i = 0; i < arr.length; i++) {
    let x = Math.max(arr[i][0], arr[i][1])
    let y = Math.min(arr[i][0], arr[i][1])
    let sum = 0
    for (let j = y + 1; j < x; j++) {
        if (j % 2 != 0) {
            sum = sum + j
        }
    }
    console.log(sum)
}
