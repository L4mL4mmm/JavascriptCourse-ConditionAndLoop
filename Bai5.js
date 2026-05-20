const prompt = require("prompt-sync")();

let number;

do {
    number = Number(prompt("Nhập số từ 1 đến 10: "));

    if (number < 1 || number > 10 || isNaN(number)) {
        console.log("Số không hợp lệ, nhập lại!");
    }

} while (number < 1 || number > 10 || isNaN(number));

console.log("Bạn đã nhập số hợp lệ:", number);