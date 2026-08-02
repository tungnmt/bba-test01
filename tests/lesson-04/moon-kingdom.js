// STAGE 04
// Bài 1
function createCharacters() {
    const characters = [
        {name: "Nguyen", level: 1, health: 100},
        {name: "Minh", level: 2, health: 200},
        {name: "Tung", level: 3, health: 300},
        {name: "Mario", level: 4, health: 400},
        {name: "Tester", level: 5, health: 500}
    ];

    const charactersPowerUp = characters.map((characters) =>({
        name: characters.name.toUpperCase(),
        level: characters.level * 2,
        health: characters.health *3
    }));

    const possibleWinners = charactersPowerUp.filter(characters => characters.health > 1000)

    console.log(characters);
    console.log(charactersPowerUp);
    console.log(possibleWinners)
}
createCharacters();
console.log("----------Bài 2------------");
// Bài 2
function printLeaderboard(){
    const players = [
        {name: "Mario", score: 1000},
        {name: "Teser", score: 0},
        {name: "Nguyen", score: 9000},
        {name: "Minh", score: 1},
        {name: "Tung", score: 10},
        {name: "Mario 2", score: 10}
    ]

    const sortPlayers = players.sort((a, b) => b.score - a.score);
    const medals = ["🥇", "🥈", "🥉"];

    for (let i = 0; i < sortPlayers.length; i++) {
    const player = sortPlayers[i];
    const medal = medals[i] ? `${medals[i]}` : " "; 
    console.log(`${medal}${i + 1}. ${player.name} - ${player.score}`);
  }
}
printLeaderboard();