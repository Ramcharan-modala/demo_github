// 1. Creating a String
const str = "Hello JavaScript";

console.log(str);


// 2. String Length
console.log(str.length);


// 3. charAt(index)
console.log(str.charAt(1));


// 4. at(index)
console.log(str.at(-1));


// 5. slice(start, end)
console.log(str.slice(0, 5));


// 6. substring(start, end)
console.log(str.substring(6, 16));


// 7. toUpperCase()
console.log(str.toUpperCase());


// 8. toLowerCase()
console.log(str.toLowerCase());


// 9. trim()
const text = "   JavaScript   ";

console.log(text.trim());


// 10. trimStart()
console.log(text.trimStart());


// 11. trimEnd()
console.log(text.trimEnd());


// 12. replace(oldValue, newValue)
const msg = "I like Java";

console.log(msg.replace("Java", "JavaScript"));


// 13. replaceAll(oldValue, newValue)
const sentence = "cat dog cat bird";

console.log(sentence.replaceAll("cat", "lion"));


// 14. split(separator)
console.log(str.split(" "));


// 15. includes(searchString)
console.log(str.includes("Java"));


// 16. startsWith(searchString)
console.log(str.startsWith("Hello"));


// 17. endsWith(searchString)
console.log(str.endsWith("Script"));


// 18. indexOf(searchString)
console.log(str.indexOf("Java"));


// 19. Template Literals
const name = "Uma";
const age = 24;

const output = `My name is ${name} and I am ${age} years old.`;

console.log(output);


// 20. String Iteration (for...of)
for (let ch of str) {
    console.log(ch);
}


// 21. Array.from()
const arr = Array.from(str);

console.log(arr);


// 22. valueOf()
console.log(str.valueOf());


// 23. match()
const text1 = "Java JavaScript Java";

console.log(text1.match(/Java/g));


// 24. search()
console.log(text1.search("JavaScript"));