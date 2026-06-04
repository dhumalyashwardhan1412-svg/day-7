console.log("hello world");



let ch = "A";

switch (ch) {
    case "A":
        console.log("vowel", ch);
        break;
    case "E":
        console.log("vowel", ch);
        break;
    case "I":
        console.log("vowel", ch);
        break;
    case "O":
        console.log("vowel", ch);
        break;
    case "U":
        console.log("vowel", ch);
        break;
    default:
        console.log("consonant", ch);
        break;
    
}


let age = 10;

let status = age >= 18 ? "you are eligible to vote" : "you are not eligible to vote";
console.log(status);

for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        continue; // skip the rest of the loop for this iteration

    }
    console.log("i=", i);
}

for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        break; // exit the loop entirely
    }
    console.log("i=", i);
}