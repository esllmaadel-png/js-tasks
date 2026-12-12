let arr = [1, 2, 0, 4, 0, 5, 6]

for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 0) {

        let left = 0
        let right = i - 1

        while (left < right) {
            let x = arr[left]
            arr[left] = arr[right]
            arr[right] = x
            left++
            right--
        }
    }
}

console.log(arr.join())