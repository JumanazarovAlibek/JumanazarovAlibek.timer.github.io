let seconds = 0;
let timer = null;
let running = false;

function update() {
    let hrs = Math.floor(seconds / 3600);
    let mins = Math.floor((seconds % 3600) / 60);
    let secs = seconds % 60;

    document.getElementById("time").textContent =
        String(hrs).padStart(2, "0") + ":" +
        String(mins).padStart(2, "0") + ":" +
        String(secs).padStart(2, "0");
}

function start() {
    if (!running) {
        running = true;
        timer = setInterval(() => {
            seconds++;
            update();
        }, 1000);
    }
}

function pause() {
    clearInterval(timer);
    running = false;
}

function reset() {
    clearInterval(timer);
    running = false;
    seconds = 0;
    update();
}
