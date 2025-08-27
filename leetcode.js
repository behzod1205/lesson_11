var similarPairs = function(words) {
    let n = words.length
    let count = 0


    for (let i = 0; i < n; i++){

        let set1 = new Set(words[i])

        for (let j = i + 1; j < n; j++ ){
            let set2 = new Set(words[j])

            if(set1.size == set2.size){
                let check = true
                for (let el of set1){
                    if(!set2.has(el)){
                        check = false
                        break
                    }
                }
                if(check){
                    count++
                }
            }
        }
    }
    return count
}


console.log(similarPairs(["aba","aabb","abcd","bac","aabc"]))
console.log(similarPairs(["aabb","ab","ba"]))
console.log(similarPairs(["nba","cba","dba"]))