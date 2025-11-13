const timeDisplay = document.getElementById("time");
const dateDisplay = document.getElementById("date");

function updateClock() {
  let now = new Date();

  // Get time
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // Format (add 0 if <10)
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  // Display time
  timeDisplay.textContent = `${hours}:${minutes}:${seconds}`;

  // Get date
  let day = now.getDate();
  let month = now.getMonth() + 1; // 0-11
  let year = now.getFullYear();

  // Format
  day = day < 10 ? "0" + day : day;
  month = month < 10 ? "0" + month : month;

  // Display date
  dateDisplay.textContent = `${day}/${month}/${year}`;
}

// Run every second
setInterval(updateClock, 1000);

// Run immediately at start
updateClock();
