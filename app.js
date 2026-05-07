 var interval;

    function startCountdown() {

      clearInterval(interval);

  
      var  eidDate = new Date("May 27, 2026 00:00:00").getTime();

      interval = setInterval(() => {

        var  now = new Date().getTime();
        var  diff = eidDate - now;

        if (diff <= 0) {
          clearInterval(interval);
          document.getElementById("output").innerHTML =
            "<div class='box'><h2>Eid Mubarak 🎉</h2></div>";
          return;
        }

        let days = Math.floor(diff / (1000 * 60 * 60 * 24));
        let hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
        let minutes = Math.floor((diff / (1000 * 60)) % 60);
        let seconds = Math.floor((diff / 1000) % 60);

        document.querySelector("#output").innerHTML =
          `<div class="box">
          <h1>  Advaced Eid mubarak🎉</h1>
            <h2> ----🐐🐐BKRA EID COUNTDOWN----</h2>
            <div class="time">📅 ${days} Days</div>
            <div class="time">⏰ ${hours} Hours</div>
            <div class="time">🕒 ${minutes} Minutes</div>
            <div class="time">⏱️ ${seconds} Seconds</div>
          </div>`;

      }, 1000);
    }