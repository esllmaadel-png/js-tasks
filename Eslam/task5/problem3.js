function isPrefix(word, prefix) {
    return word.startsWith(prefix.slice(0, -1))
}

function isSuffix(word, suffix) {
    return word.endsWith(suffix.slice(1))
}

console.log(isPrefix("automation", "auto-"))
console.log(isSuffix("arachnophobia", "-phobia"))
console.log(isPrefix("retrospect", "sub-"))
console.log(isSuffix("vocation", "-logy"))