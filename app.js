// Question#38-40






// Answer#1








function letter(a, b) {
    let result = 1;
    for (let i = 0; i < b; i++) {
        result *= a;
    }
    return result;
}

console.log(letter(2, 3));







// Answer#2









function thisYear(year) {
    if (year % 4 === 0 && year % 100 !== 0 || year % 400 === 0) {
        return true;
    } else {
        return false;
    }
}

console.log(thisYear(2020));











// Answer#3



function smallLetters(a, b, c) {
    return (a + b + c) / 2;
}

function calcArea(a, b, c) {
    let S = smallLetters(a, b, c);
    let area = Math.sqrt(S * (S - a) * (S - b) * (S - c));
    return area;
}

console.log(calcArea(3, 4, 5));













// Answer#4








function average(m1, m2, m3) {
    return (m1 + m2 + m3) / 3;
}

function percentage(m1, m2, m3) {
    let total = m1 + m2 + m3;
    return (total / 300) * 100;
}

function lastFunction(m1, m2, m3) {
    let avg = average(m1, m2, m3);
    let percent = percentage(m1, m2, m3);

    console.log("Average: " + avg);
    console.log("Percentage: " + percent + "%");
}

lastFunction(85, 90, 80);










// Answer#5










function myIndexOf(str, char) {
    for (let i = 0; i < str.length; i++) {
        if (str[i] === char) {
            return i;
        }
    }
    return -1;
}

console.log(myIndexOf("Pakistani", "n"));









// Answer#6










function removel(sentence) {
    let newStr = "";
    for (let i = 0; i < sentence.length; i++) {
        let char = sentence[i].toLowerCase();
        if ("aeiou".indexOf(char) === -1) {
            newStr += sentence[i];
        }
    }
    return newStr;
}

console.log(removel("Hello World"));









// Answer#7












function countDoubleVowels(text) {
    let count = 0;

    for (let i = 0; i < text.length - 1; i++) {
        let pair = text[i] + text[i + 1];
        pair = pair.toLowerCase();

        switch (pair) {
            case "aa":
            case "ae":
            case "ai":
            case "ao":
            case "au":
            case "ea":
            case "ee":
            case "ei":
            case "eo":
            case "eu":
            case "ia":
            case "ie":
            case "ii":
            case "io":
            case "iu":
            case "oa":
            case "oe":
            case "oi":
            case "oo":
            case "ou":
            case "ua":
            case "ue":
            case "ui":
            case "uo":
            case "uu":
                count++;
                break;
        }
    }

    return count;
}

console.log(countDoubleVowels("Pleases read this application"));






// Answer#8














function toMeterseters(km) {
    return km * 1000;
}

function feet(km) {
    return km * 3280.84;
}

function inches(km) {
    return km * 39370.1;
}

function toCentimeters(km) {
    return km * 100000;
}

let distanceKm = 5; // Example

console.log("Meters: " + toMeterseters(distanceKm));
console.log("Feet: " + feet(distanceKm));
console.log("Inches: " + inches(distanceKm));
console.log("Centimeters: " + toCentimeters(distanceKm));





// Answer#9










function overtimePay(hoursWorked) {
    if (hoursWorked > 40) {
        let overtimeHours = hoursWorked - 40;
        return overtimeHours * 12;
    } else {
        return 0;
    }
}

console.log(overtimePay(45));











// LastQuestion 10 Samjh nhi Aya
