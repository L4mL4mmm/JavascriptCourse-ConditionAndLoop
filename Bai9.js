const prompt = require("prompt-sync")();

let number = Number(prompt("Nhập một số nguyên: "));
let isPrime = true;

if (number < 2) {
    isPrime = false;
} else {
    for (let i = 2; i < number; i++) {

        // Nếu chia hết thì không phải số nguyên tố
        if (number % i === 0) {
            isPrime = false;
            break;
        }
    }
}

// In kết quả
if (isPrime) {
    console.log(number + " là số nguyên tố");
} else {
    console.log(number + " không phải số nguyên tố");
}