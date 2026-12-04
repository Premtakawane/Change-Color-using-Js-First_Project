// const userData = document.querySelector("#red");

// console.log(userData.textContent);

// const redBox = document.querySelector("#red");
// const button = document.querySelector("#chgBtnRed");

// button.addEventListener("click", function () {
//   redBox.style.backgroundColor = "red";
// });

// const blackMode = document.querySelector("body");
// const button = document.querySelector("#chgBtnRed");

// button.addEventListener("click", function () {
//   blackMode.style.backgroundColor = "black";
//   blackMode.style.color = "white";
// });

// const button2 = document.querySelector("#chgBtnWhite");

// button2.addEventListener("click", function () {
//   blackMode.style.backgroundColor = "white";
//   blackMode.style.color = "black";
// });

const WholeBody = document.querySelector("body");
// const button = document.querySelector("#chgBtnRed");
const RedSuqre = document.querySelector("#red");
const blueSuqre = document.querySelector("#blue");
const greenSuqre = document.querySelector("#green");
const yellowSuqre = document.querySelector("#yellow");
const WhiteSuqre = document.querySelector("#White");

RedSuqre.addEventListener("click", function () {
  WholeBody.style.backgroundColor = "red";
  //   WholeBody.style.color = "white";
});

blueSuqre.addEventListener("click", function () {
  WholeBody.style.backgroundColor = "blue";
});

greenSuqre.addEventListener("click", function () {
  WholeBody.style.backgroundColor = "green";
});

yellowSuqre.addEventListener("click", function () {
  WholeBody.style.backgroundColor = "yellow";
});

WhiteSuqre.addEventListener("click", function () {
  WholeBody.style.backgroundColor = "white";
});
