let [milliseconds, seconds, minutes, hours] = [0, 0, 0, 0];
let TimeRef = document.querySelector(".stopwatch");
let lapsList = document.querySelector(".laps");
let int = null;
let lapCount = 0;

const pauseBtn = document.getElementById("pause-timer");

document.getElementById("start-timer").addEventListener("click", () => {
  if (int !== null) {
    clearInterval(int);
  }
  int = setInterval(displayTimer, 10);
  pauseBtn.textContent = "Pause";
});
pauseBtn.addEventListener("click", () => {
  if (int !== null) {
    clearInterval(int);
    int = null;
    pauseBtn.textContent = "Resume";
  } else {
    int = setInterval(displayTimer, 10);
    pauseBtn.textContent = "Pause";
  }
});

document.getElementById("reset-timer").addEventListener("click", () => {
  clearInterval(int);
  [milliseconds, seconds, minutes, hours] = [0, 0, 0, 0];
  TimeRef.innerHTML = "00 : 00 : 00 : 000";
  lapsList.innerHTML = "";
  lapCount = 0;
  pauseBtn.textContent = "Pause";
});
document.getElementById("lap-record").addEventListener("click", () => {
  if (int !== null) {
    lapCount++;
    const lapTime = TimeRef.innerHTML;
    const lapItem = document.createElement("li");
    lapItem.textContent = `Lap ${lapCount} - ${lapTime}`;
    lapsList.appendChild(lapItem);
  }
});

function displayTimer() {
  milliseconds += 10;
  if (milliseconds == 1000) {
    milliseconds = 0;
    seconds++;
    if (seconds == 60) {
      seconds = 0;
      minutes++;
      if (minutes == 60) {
        minutes = 0;
        hours++;
      }
    }
  }
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  let ms =
    milliseconds < 10
      ? "00" + milliseconds
      : milliseconds < 100
      ? "0" + milliseconds
      : milliseconds;
  TimeRef.innerHTML = `${h} : ${m} : ${s} : ${ms}`;
}
