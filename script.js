class CountdownTimer {
  constructor({ selector, targetDate }) {
    this.selector = selector;
    this.targetDate = targetDate;
    this.start();
  }
  start() {
    this.updateTimer();
    this.intervalId = setInterval(() => {
      this.updateTimer();
    }, 1000);
  }
  updateTimer() {
    const timer = document.querySelector(this.selector);

    const daysLeft = timer.querySelector('[data-value="days"]');
    const hoursLeft = timer.querySelector('[data-value="hours"]');
    const minsLeft = timer.querySelector('[data-value="mins"]');
    const secsLeft = timer.querySelector('[data-value="secs"]');

    let time = this.targetDate - new Date();

    if (time <= 0) {
      clearInterval(this.intervalId);
      console.log("End");

      daysLeft.textContent = "00";
      hoursLeft.textContent = "00";
      minsLeft.textContent = "00";
      secsLeft.textContent = "00";
      return;
    }

    const days = Math.floor(time / (1000 * 60 * 60 * 24));
    const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((time % (1000 * 60)) / 1000);


    daysLeft.textContent = String(days).padStart(2, "0");
    hoursLeft.textContent = String(hours).padStart(2, "0");
    minsLeft.textContent = String(mins).padStart(2, "0");
    secsLeft.textContent = String(secs).padStart(2, "0");
  }
}

const point = new CountdownTimer({
  selector: "#timer-1",
  targetDate: new Date("Jul 17, 2030"),
});
