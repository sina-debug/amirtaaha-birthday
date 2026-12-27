// پخش خودکار موسیقی پس از اولین کلیک کاربر (محدودیت مرورگرها)
const audio = document.getElementById('bgMusic');
let playing = false;

function tryPlay() {
  if (!playing && audio) {
    audio.volume = 0.6;
    audio.play().then(() => {
      playing = true;
    }).catch(() => {
      // اگر مرورگر اجازه نداد، کاربر باید دوباره کلیک کند
    });
  }
}

document.addEventListener('click', tryPlay, { once: false });
document.addEventListener('touchstart', tryPlay, { once: false });