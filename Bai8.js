let sum = 0;

console.log("Các số thỏa mãn:");

for (let i = 1; i <= 50; i++) {

    // Bỏ qua số chia hết cho 5
    if (i % 5 === 0) {
        continue;
    }

    console.log(i);
    sum += i;

    // Dừng khi tổng vượt quá 200
    if (sum > 200) {
        break;
    }
}

console.log("Tổng cuối cùng:", sum);