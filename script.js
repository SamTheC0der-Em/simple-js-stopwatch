"use strict";

const displayEl = document.getElementById("timeDisplay");
const startBtnEl = document.getElementById("startBtn");
const stopBtnEl = document.getElementById("stopBtn");
const resetBtnEl = document.getElementById("resetBtn");

let seconds = 0;
let minutes = 0;
let hours = 0;
let intervalId;

function updateDisplay() {
  seconds++;
  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }

  if (minutes === 60) {
    minutes = 0;
    hours++;
  }

  let h = String(hours).padStart(2, "0");
  let m = String(minutes).padStart(2, "0");
  let s = String(seconds).padStart(2, "0");

  displayEl.textContent = `${h}:${m}:${s}`;
}

startBtnEl.addEventListener("click", function () {
  clearInterval(intervalId);
  intervalId = setInterval(updateDisplay, 1000);
});

stopBtnEl.addEventListener("click", function () {
  clearInterval(intervalId);
});

resetBtnEl.addEventListener("click", function () {
  clearInterval(intervalId);

  seconds = 0;
  minutes = 0;
  hours = 0;

  displayEl.textContent = "00:00:00";
});
