const prompt = require("prompt-sync")();

// Sinh số ngẫu nhiên từ 1 đến 100
let randomNumber = Math.floor(Math.random() * 100) + 1;

let isWin = false;

for (let i = 1; i <= 5; i++) {

    let guess = Number(prompt(`Lần đoán ${i}/5 - Nhập số của bạn: `));

    if (guess === randomNumber) {
        console.log("Chúc mừng! Bạn đã đoán đúng.");
        isWin = true;
        break;
    }

    if (guess > randomNumber) {
        console.log("Số bạn đoán quá lớn.");
    } else {
        console.log("Số bạn đoán quá nhỏ.");
    }
}

// Nếu sau 5 lần vẫn chưa thắng
if (!isWin) {
    console.log("Game Over!");
    console.log("Số đúng là:", randomNumber);
}