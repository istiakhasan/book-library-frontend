 const video = document.getElementById("myVideo");
    const playPauseBtn = document.getElementById("playPauseBtn");
    const gallary_video = document.getElementsByClassName('gallary_video')
    const play_btn = document.getElementsByClassName('play')
    for (let i = 0; i < gallary_video.length; i++) {
      const element = gallary_video[i];
      element.addEventListener("click", function () {
        var button = element.parentElement.querySelector('.play');
        if (element.paused || element.ended) {
          element.play();
          button.innerHTML = `<i class="fa-solid fa-pause pay_pause_btn"></i>`;
        } else {
          element.pause();
          button.innerHTML = `<i class="fa-solid fa-play pay_pause_btn"></i>`;
        }
      });

    }
    for (let i = 0; i < play_btn.length; i++) {
      const element = play_btn[i];
      element.addEventListener("click", function () {
        if (gallary_video[i].paused || gallary_video[i].ended) {
          gallary_video[i].play();
          element.innerHTML = `<i class="fa-solid fa-pause pay_pause_btn"></i>`;
        } else {
          gallary_video[i].pause();
          element.innerHTML = `<i class="fa-solid fa-play pay_pause_btn"></i>`;
        }
      });

    }