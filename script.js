const riddles = [
  {
    question: "I dress a bride on her happiest day, and I blanket the earth on its coldest night. What color am I?",
    answers: ["white"],
    image: "image/gift.png",
  },
];

const correctMessage = "SURPRISE BEBI, MERRY CHRISTMAS AND I LOVE YOU. HANAPIN MO NA LANG TO BEBI SA ILALIM NG CHRISTMAS TREE NIYO";
const wrongMessage = "MALI NGA KASI";

const riddleText = document.getElementById("riddle");
const form = document.getElementById("answer-form");
const input = document.getElementById("answer");
const message = document.getElementById("message");
const gift = document.getElementById("gift");
const nextButton = document.getElementById("next");

let current = 0;

function clean(text) {
  return text.trim().toLowerCase().replace(/\s+/g, " ");
}

function showRiddle() {
  riddleText.textContent = riddles[current].question;
  input.value = "";
  message.textContent = "";
  gift.hidden = true;
  nextButton.hidden = true;
  form.hidden = false;
  input.focus();
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const riddle = riddles[current];
  const isCorrect = riddle.answers.map(clean).includes(clean(input.value));

  if (!isCorrect) {
    message.textContent = wrongMessage;
    return;
  }

  message.textContent = correctMessage;
  form.hidden = true;
  gift.src = riddle.image;
  gift.hidden = false;
  nextButton.hidden = current === riddles.length - 1;
});

nextButton.addEventListener("click", function () {
  current++;
  showRiddle();
});

showRiddle();