// Date de l'événement : 12 décembre 2026 à 10h00
// Fuseau horaire : UTC+2

const eventDate = new Date("2026-12-12T10:00:00+02:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const difference = eventDate - now;

    const days = document.getElementById("days");
    const hours = document.getElementById("hours");
    const minutes = document.getElementById("minutes");
    const seconds = document.getElementById("seconds");

    if (difference <= 0) {

        days.textContent = "00";
        hours.textContent = "00";
        minutes.textContent = "00";
        seconds.textContent = "00";

        document.querySelector(".countdown-section h2").textContent =
            "C'EST LE GRAND JOUR !";

        document.querySelector(".countdown-section > p").textContent =
            "Nous sommes heureux de vous accueillir.";

        clearInterval(countdownInterval);
        return;
    }

    const d = Math.floor(difference / (1000 * 60 * 60 * 24));
    const h = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const m = Math.floor((difference / (1000 * 60)) % 60);
    const s = Math.floor((difference / 1000) % 60);

    days.textContent = String(d).padStart(2, "0");
    hours.textContent = String(h).padStart(2, "0");
    minutes.textContent = String(m).padStart(2, "0");
    seconds.textContent = String(s).padStart(2, "0");
}

updateCountdown();

const countdownInterval = setInterval(updateCountdown, 1000);