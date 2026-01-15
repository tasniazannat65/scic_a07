function palindromeString(str) {
   const normalString = str.toLowerCase();
    const reversedString = normalString.split("").reverse().join("");
    return normalString === reversedString;
    
}
console.log(palindromeString('madam'));
console.log(palindromeString('hello'));