// BÀI 2

let powerUp = "654";
let effect = "";

if (powerUp === 'mushroom'){
    effect = "Mario becomes Super!"
} else if (powerUp === 'flower'){
    effect = "Mario can shoot fireballs!"
} else if (powerUp === "star"){
    effect = "Mario is invincible!"
} else if (powerUp === ""){
    effect = "Mario is normal"
} else {
    effect = "Unknow power-up"
};
console.log(effect);