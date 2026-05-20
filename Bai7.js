const prompt = require("prompt-sync")();

let salary = Number(prompt("Nhập lương (triệu): "));
let age = Number(prompt("Nhập tuổi: "));
let badDebt = prompt("Có nợ xấu không? (Yes/No): ");

if (
    salary > 15 &&
    age >= 18 &&
    age <= 60 &&
    badDebt.toLowerCase() === "no"
) {
    console.log("Đủ điều kiện vay vốn");
} else {
    console.log("Không đủ điều kiện vay vốn");
}