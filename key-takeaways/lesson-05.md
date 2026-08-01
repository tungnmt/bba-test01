# Buổi 5
console.log("Hello, World!");
let myname1 = "Nguyễn Minh Tùng";
console.log(myname1);

// Hằng-Không thay đổi
const myname = "Nguyễn Minh Tùng";
console.log(myname);
console.log(myname);
console.log(myname);
const a = 10;
const b = 20;
console.log(a > b);

// So sánh == và ===
// So sánh khác !== 

// *Toán tử logic Và: && Hoặc ||
//Toán tử 1 ngôi, Ví dụ: Prefix: toán tử nằm trước +- trước, trả giá trị sau b = ++a (let a=10 => in ra a =11, b=11)

// Postfix: toán tủ nằm sau : trả về giá trị trước rồi mới tăng b= a++ (let a =10 => in ra a=11, b=10)

const info = {
    name: "tung",
    age: 26
};
console.log(info.name);
g
//Mảng
const favCities = ["Hà Nội", "New York", "Đà Nẵng"]
console.log(favCities[2]); //index bắt đầu từ 0
console.log(favCities.length);
favCities.push("Tùng");
console.log(favCities)

//Kết hợp for với mảng
for (let i=0; i<favCities.length; i++){
    console.log(favCities[i])
}

//Function - Quy tắc đặt tên Hàm = camelCase
function tinhDientich(dai, rong) {
    console.log(`Diện tích hình chữ nhật có dai*rong ${dai}*${rong} là: ${dai * rong}`);
};
tinhDientich(6, 8);