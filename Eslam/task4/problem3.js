let arr = [4, 4, 5]
let counting = 0
for (let i = 0; i < arr.length; i++) {
    if (arr.includes(arr[i] + 1)) {
        counting++
    }
} console.log(counting)

arr = [1, 2, 3]
counting = 0
for (let i = 0; i < arr.length; i++) {
    if (arr.includes(arr[i] + 1)) {
        counting++
    }
} console.log(counting)

arr = [1, 1, 3, 3, 5, 5, 7, 7]
counting = 0
for (let i = 0; i < arr.length; i++) {
    if (arr.includes(arr[i] + 1)) {
        counting++
    }
} console.log(counting)

arr = [1, 3, 2, 3, 5, 0]
counting = 0
for (let i = 0; i < arr.length; i++) {
    if (arr.includes(arr[i] + 1)) {
        counting++
    }
} console.log(counting)


