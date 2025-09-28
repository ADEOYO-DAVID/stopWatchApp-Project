let time = 0;
let intervalId = null;

function updateDisplay () {
    const hours = Math.floor(time / 3600000);
    const minutes = Math.floor((time % 3600000) / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = time % 1000;
    document.getElementById('display').textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(3, '0')}`;
}

function startStopwatch() {
    if(!intervalId) {
        intervalId = setInterval(() => {
            time += 10;
            updateDisplay();
        }, 10);
    }
}

function stopStopwatch() {
    clearInterval(intervalId);
    intervalId = null;
}

function resetStopwatch() {
    stopStopwatch();
    time = 0;
    updateDisplay();
}