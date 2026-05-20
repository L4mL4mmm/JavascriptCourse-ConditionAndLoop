const prompt = require("prompt-sync")();

let w = Number(prompt("Nhập chiều rộng: "));
let h = Number(prompt("Nhập chiều cao: "));

for (let i = 1; i <= h; i++) {
    let row = "";

    for (let j = 1; j <= w; j++) {
        row += "* ";
    }

    console.log(row);
}