// EXERCISE 1

const maxOfTwoNumbers = (x, y) => {
    if (x >= y) {
        return x;
    } else {
        return y;
    }
}
console.log('Exercise 1 Result:', maxOfTwoNumbers(3, 9));

// EXERCISE 2
function isAdult(age) {
    if (age >= 18) {
        return `Adult`
    } else {
        return `Minor`
    }
}
console.log('Exercise 2 Result:', isAdult(18))

// EXERCISE 3
function isCharAVowel(char) {

    if (char === 'a' || char === 'o' || char === 'u' || char === 'i' || char === 'e') {
        return true
    } else {
        return false
    }
}
console.log('Exercise 3 Result:', isCharAVowel('a'))

// EXERCISE 4
function generateEmail(name, domain) {
    return `${name}@${domain}`
}
console.log('Exercise 4 Result:', generateEmail("johnsmith", "example.com"));

// EXERCISE 5
function greetUser(name, time) {
    return `Good ${time}, ${name}`
}
console.log('Exercise 5 Result:', greetUser("Sam", "morning"));

// EXERCISE 6
function maxOfThree(num1, num2, num3) {
    if (num1 >= num2 && num1 >= num3) { return num1 }
    else if (num2 >= num3 && num2 >= num1) { return num2 }
    else if (num3 >= num1 && num3 >= num2) { return num3 }
    else { return 'ERROR' }
}
console.log('Exercise 6 Result:', maxOfThree(5, 10, 8));

// EXERCISE 7
function calculateTip(tipPerc, bill) {
    let total = bill * tipPerc / 100
    return total
}
console.log('Exercise 7 Result:', calculateTip(50, 20))

// EXERCISE 8
function convertTemperature(temp, scale) {
    if (scale === 'C') {
        let degree = (temp * 1.8) + 32
        return degree
    }
    else if (scale === 'F') {
        let degree = (temp - 32) * 5 / 9
        return degree
    } else { return 'ERROR' }

}
console.log('Exercise 8 Result:', convertTemperature(32, "F"));

// EXERCISE 9
function basicCalculator(num1, num2, opr) {
    if (opr === 'add') {
        let total = num1 + num2
        return total
    } else if (opr === 'subtract') {
        let total = num1 - num2
        return total
    }
    else if (opr === 'multiply') {
        let total = num1 * num2
        return total
    } else if (opr === 'divide') {
        let total = num1 / num2
        return total
    } else { return 'ERROR' }
}
console.log('Exercise 9 Result:', basicCalculator(10, 5, "subtract"));

