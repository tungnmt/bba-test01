// STAGE 03: Chinh phục Cloud Kingdom

let playerName = "Mario";
let currentLives = 3;
const coins = {
    Level_1 : 25,
    Level_2 : 30,
    Level_3 : 45
};
let totalCoins = coins.Level_1+coins.Level_2+coins.Level_3;

function tinhTrungbinh() {
    console.log(`Tổng coin các Level là: ${totalCoins}`);
    console.log(`Trung bình cộng là (tổng / 3): ${totalCoins/3} `)
};

function tinhSodu(){
    console.log(`Số dư khi chia cho 3 là: ${totalCoins% 3}`)
}

tinhTrungbinh();
tinhSodu();