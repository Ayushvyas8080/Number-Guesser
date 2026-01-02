const minNum = 1;
const maxNum = 100;
const ans = Math.floor(Math.random() * (maxNum - minNum + 1) + minNum);

let attempts = 0;
let guess;
let running = true;

console.log(ans);

while (running == true) {
  guess = window.prompt(`Guess the number between ${minNum} and ${maxNum}`);
  guess = Number(guess);

  if (isNaN(guess)) {
    window.alert('Please Enter A Valid Number');
  } else if (guess < minNum || guess > maxNum) {
    window.alert('Please Enter A Valid Number');
  } else {
    attempts++;
    if (guess > ans) {
      window.alert('Too high! Try Again');
    } else if (guess < ans) {
      window.alert('Too Low! Try Again');
    } else {
      window.alert(
        `Congrats You Got The Correct Answer:${ans}. It Took You ${attempts} Attempts`
      );
      running = false;
    }
  }
}
