function findPairsDiv17() {
  let count = 0;
  for (let i = 1; i <= 100; i++) {
    for (let j = i; j <= 100; j++) {
        const sum = i + j;
        if (sum % 17 === 0) {
            count++;
            console.log(`(${i}, ${j}) = ${sum}`);
      }
    }
  }
  console.log(`\nTổng cộng: ${count} cặp`);
}

findPairsDiv17();