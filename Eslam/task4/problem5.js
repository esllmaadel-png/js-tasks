let arr = [4, 1, 3, 10, 8]

let minimum = 0
let maximum = 0

for (let i = 0; i < arr.length; i++) {
    if (arr[i] < arr[minimum]) {
        minimum = i
    }
    if (arr[i] > arr[maximum]) {
        maximum = i
    }
}
let x = arr[minimum]
arr[minimum] = arr[maximum]
arr[maximum] = x



console.log(arr.join(' '))