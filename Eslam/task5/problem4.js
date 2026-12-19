function capMe(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        let name = arr[i]
        let fixedName = name[0].toUpperCase() + name.slice(1).toLowerCase()
        result.push(fixedName)
    }
    return result
}

console.log(capMe(["mavis", "senaida", "letty"]))
console.log(capMe(["samuel", "MABELLE", "letitia", "meridith"]))
console.log(capMe(["Slyvia", "Kristal", "Sharilyn", "Calista"]))