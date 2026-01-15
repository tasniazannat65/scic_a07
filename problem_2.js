function countVowels(str) {
    let count = 0;
    const vowels = 'aeiou';
    
    str = str.toLowerCase();
    for (let character of str){
        if(vowels.includes(character)){
            count++;
        }
    }
    return count;
}
console.log(countVowels('programming'));