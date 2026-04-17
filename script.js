function updateTime() {
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // biar formatnya 2 digit (01, 02, dst)
    hours = String(hours).padStart(2, '0');
    minutes = String(minutes).padStart(2, '0');
    seconds = String(seconds).padStart(2, '0');

    const timeString = `${hours}:${minutes}:${seconds}`;

    document.getElementById("time").textContent = timeString;
}

// update tiap 1 detik
setInterval(updateTime, 1000);

// biar langsung muncul tanpa nunggu 1 detik
updateTime();