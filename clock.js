function digitalClock() {
  const today = new Date();
  let hours = today.getHours();
  const minutes = today.getMinutes().toString().padStart(2, "0");
  const seconds = today.getSeconds().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  const date = today.getDate();

  // Convert to 12-hour format
  hours = hours % 12;
  hours = hours ? hours : 12; // 0 becomes 12
  hours = hours.toString().padStart(2, "0");

  document.getElementById(
    "clock"
  ).textContent = `${hours}:${minutes}:${seconds} ${ampm}`;
  document.getElementById("date").textContent = `${
    [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ][today.getDay()]
  } ${date} ${today.toLocaleString("default", {
    month: "long",
  })} ${today.getFullYear()}`;
}

setInterval(digitalClock, 1000);
digitalClock();
