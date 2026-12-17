function welcomeCrew(name) {
    const message = `Welcome, ${name}!`;
    console.log(message);
    return message;
}
welcomeCrew("Nova");
welcomeCrew("Orion");

function calculateFuel(distance, rate) {
    const fuel = distance * rate;
    return fuel;
}

const fuelNeeded = calculateFuel(120, 2);
console.log(fuelNeeded);

console.log(calculateFuel(50, 3));
console.log(calculateFuel(80, 2));

function planMission() {
   const report = document.getElementById("report");
   const ids = ["distance", "rate", "available"];
   for (let i = 0; i < ids.length; i++) {
       const raw = document.getElementById(ids[i]).value;
       if (!isValidNumber(raw)) {
           report.textContent =
               "Enter valid non-negative numbers in every field.";
           return;
       }
   }

   const crew = document.getElementById("crew").value;
   const distance = Number(document.getElementById("distance").value);
   const rate = Number(document.getElementById("rate").value);
   const needed = calculateFuel(distance, rate);

   const available = Number(document.getElementById("available").value);
   const status = checkReadiness(available, needed);

   report.textContent = `${welcomeCrew(crew)} You need ` +
   `${needed.toFixed(2)} fuel units. ${status}.`;
}

function isValidNumber(value) {
    const text = String(value).trim();
    return text !== "" &&
        Number.isFinite(Number(text)) && Number(text) >= 0;
}

document.getElementById("plan")
    .addEventListener("click", planMission);

function checkReadiness(available, needed) {
    if (available >= needed) {
    return "ready for launch";
}
return "More fuel required";
}