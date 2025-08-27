function numInStr(arr){

    let new_arr = []

    for (let el of arr){
        for (let char of el){
            if (/[0-9]/.test(char)){
                new_arr.push(el)
                break
            }
        }
    }

    return new_arr

}

console.log(numInStr(["1a", "a", "2b", "b"]))
console.log(numInStr(["abc", "abc10"]))
console.log(numInStr(["abc", "ab10c", "a10bc", "bcd"]))
console.log(numInStr(["this is a test", "test1"]))