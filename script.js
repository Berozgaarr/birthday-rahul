function showScreen(num) {
  document.querySelectorAll('.screen').forEach(s =>
    s.classList.remove('active')
  );
  document.getElementById('screen' + num).classList.add('active');
}

/* 🎵 Music */
const song = document.getElementById("song");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", () => {
  song.play();
  musicBtn.innerText = "🎉 Next Surprise";
  setTimeout(() => showScreen(4), 1000);
});

/* 🎈 Decorate */
function decorateParty() {
  const balloons = document.getElementById("balloons");
  balloons.innerHTML = "";

  for (let i = 0; i < 25; i++) {
    const b = document.createElement("span");
    b.innerText = "🎈";
    b.style.left = Math.random() * 100 + "vw";
    b.style.animationDuration = (4 + Math.random() * 3) + "s";
    balloons.appendChild(b);
  }
  setTimeout(() => showScreen(5), 1500);
}

/* 🔪 Knife Cursor */
const knife = document.createElement("div");
knife.id = "knife";
knife.innerText = "🔪";
document.body.appendChild(knife);

document.addEventListener("mousemove", e => {
  knife.style.left = e.pageX + "px";
  knife.style.top = e.pageY + "px";
});

/* 🎂 Cake Cut */
const cake = document.getElementById("cake");
cake.addEventListener("click", () => {
  cake.classList.add("cut");

  for (let i = 0; i < 30; i++) {
    const conf = document.createElement("span");
    conf.innerText = "🎉";
    conf.style.position = "fixed";
    conf.style.left = Math.random() * 100 + "vw";
    conf.style.top = Math.random() * 100 + "vh";
    document.body.appendChild(conf);
    setTimeout(() => conf.remove(), 1200);
  }

  document.getElementById("hint").innerText =
    "🎉 Happy Birthday Rahul! Stay Happy 💙";

  setTimeout(() => cake.classList.remove("cut"), 600);
});
