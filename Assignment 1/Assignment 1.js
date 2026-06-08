let numbers = [];
// Nhập 10 phần tử từ người dùng
for(let i = 0; i < 10; i++) {
    let input = parseInt(prompt(`Nhập phần tử thứ ${i + 1}: `));
    numbers.push(input);
}
// Đếm số nguyên lớn hơn hoặc bằng 10 và lưu các số đó
let count = 0;
let cacSoLonHon10 = []; 
for(let i = 0; i < numbers.length; i++) {
    if(numbers[i] >= 10) {
        count++;
        cacSoLonHon10.push(numbers[i]); // Lưu số lớn hơn hoặc bằng 10 vào mảng cacSoLonHon10
    }
}

// Hiển thị kết quả
console.log("Mảng vừa nhập:", numbers);
console.log(`Các ${count} số lớn hơn hoặc bằng 10`);
console.log("Các số đó là:", cacSoLonHon10.join(", "));

alert(`Có ${count} số nguyên lớn hơn hoặc bằng 10\nCác số đó là: ${cacSoLonHon10.join(", ")}`);