function countAll(str){

    let letter_c = 0
    let number_c = 0


    for (let char of str){
        if (/[a-zA-Z]/.test(char)){
            letter_c += 1
        }else if (/[0-9]/.test(char)){
            number_c += 1
        }

    }

    return {"LETTERS": letter_c, "NUMBERS": number_c}
}

console.log(countAll("Hello world"))
console.log(countAll("H3ll0 w0rld"))
console.log(countAll("123456789"))