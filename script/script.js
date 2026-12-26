const btnOpenModal = document.getElementById("btnOpenModal");
const modalBlock = document.getElementById("modalBlock");
const closeModal = document.getElementById("closeModal");
const formAnswers = document.getElementById("formAnswers");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const burgerName = "Стандарт";
const burgerImage = "./image/burger.png";

let numberQuestion = 0;

formAnswers.innerHTML = `
  <div class="answers-item d-flex flex-column">
    <input type="radio" id="answerItem1" name="answer" class="d-none">
    <label for="answerItem1" class="d-flex flex-column justify-content-between">
      <img class="answerImg" src="${burgerImage}" alt="${burgerName}">
      <span>${burgerName}</span>
    </label>
  </div>
`;

const checkButtons = () => {
  if (numberQuestion === 0) {
    prevBtn.style.display = "none";
  } else if (numberQuestion > 0) {
    prevBtn.style.display = "inline-block";
  }

  if (numberQuestion === questions.length - 1) {
    nextBtn.style.display = "none";
  } else {
    nextBtn.style.display = "inline-block";
  }
};

checkButtons();

nextBtn.onclick = () => {
  numberQuestion++;
  checkButtons();
};

prevBtn.onclick = () => {
  numberQuestion--;
  checkButtons();
};

btnOpenModal.addEventListener("click", () => {
  modalBlock.classList.add("d-block");
});

closeModal.addEventListener("click", () => {
  modalBlock.classList.remove("d-block");
});
