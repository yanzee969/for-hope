document.addEventListener("DOMContentLoaded", () => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const body = document.body;

  /* ---------- Background: fireflies & petals ---------- */
  const bg = $("#bg");
  const rnd = (a, b) => a + Math.random() * (b - a);
  for (let i = 0; i < 26; i++) {
    const f = document.createElement("span");
    f.className = "ff";
    const s = rnd(3, 6);
    f.style.cssText = `left:${rnd(0, 100)}%;top:${rnd(5, 95)}%;width:${s}px;height:${s}px;--d:${rnd(5, 10)}s;--dl:${rnd(0, 8)}s;--x:${rnd(-30, 30)}px`;
    bg.appendChild(f);
  }
  for (let i = 0; i < 9; i++) {
    const p = document.createElement("span");
    p.className = "pt";
    p.style.cssText = `left:${rnd(0, 100)}%;--d:${rnd(16, 26)}s;--dl:${rnd(0, 18)}s;--x:${rnd(-120, 120)}px`;
    bg.appendChild(p);
  }

  /* ---------- Scroll reveal ---------- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }), { threshold: 0.2 })
    : null;
  function watch(root = document) {
    $$(".rv:not(.in)", root).forEach((el) => {
      // jeda bertahap agar tiap baris muncul satu per satu
      const sibs = $$(".rv", el.parentElement);
      el.style.transitionDelay = Math.min(sibs.indexOf(el), 4) * 0.12 + "s";
      io ? io.observe(el) : el.classList.add("in");
    });
  }
  watch();

  /* ---------- Opening -> Envelope ---------- */
  const opening = $("#opening");
  setTimeout(() => {
    opening.classList.add("gone");
    $("#envelope").scrollIntoView();
  }, 5200);

  /* ---------- Music ---------- */
  const music = $("#music");
  const mBtn = $("#musicToggle");
  const setMusicUI = (on) => {
    mBtn.classList.toggle("on", on);
    mBtn.textContent = on ? "♫" : "♪";
    mBtn.setAttribute("aria-label", on ? "Matikan musik" : "Putar musik");
  };
  async function play() {
    try { await music.play(); setMusicUI(true); }
    catch { setMusicUI(false); } // file belum ada / diblokir browser
  }
  mBtn.addEventListener("click", () => music.paused ? play() : (music.pause(), setMusicUI(false)));

  /* ---------- Envelope ---------- */
  const envWrap = $("#envWrap");
  $("#openEnv").addEventListener("click", () => {
    if (envWrap.classList.contains("open")) return;
    envWrap.classList.add("open");
    $("#envHint").hidden = true;
    mBtn.hidden = false;
    play();
    setTimeout(() => {
      body.classList.remove("locked");
      $("#october").scrollIntoView({ behavior: "smooth" });
    }, 2200);
  });

  /* ---------- Mood check ---------- */
  const moods = {
    tired:   { t: "Sini dulu.", m: "Hari ini nggak perlu kuat-kuat banget.\nIstirahat sebentar.\nKamu sudah melakukan cukup banyak.", b: "Peluk dulu 🫂", hug: true },
    listen:  { t: "Oke. Cerita aja.", m: "Kali ini aku nggak akan buru-buru mencari solusi.\nAku dengerin.", b: "Aku di sini." },
    miss:    { t: "Nah, ini masalah kita berdua.", m: "Jarak memang nyebelin.\nTapi setidaknya kamu tahu, di tempat lain ada seseorang yang juga sedang kangen kamu.", b: "Aku juga 🌙" },
    happy:   { t: "Nah, ini yang aku suka.", m: "Simpan hari ini baik-baik.\nNanti kalau ada hari yang berat, kita ingat lagi bahwa pernah ada hari seperti ini.", b: "Disimpan ☀️" },
    unknown: { t: "Nggak apa-apa.", m: "Kamu nggak harus selalu tahu apa yang kamu rasakan.\nKadang cukup menjalani hari ini dulu.", b: "Pelan-pelan aja" }
  };
  const box = $("#moodBox"), mb = $("#moodBtn");
  let curMood = null;
  $$(".mood").forEach((c) => c.addEventListener("click", () => {
    curMood = moods[c.dataset.mood];
    $$(".mood").forEach((x) => x.classList.toggle("sel", x === c));
    $("#moodTitle").textContent = curMood.t;
    $("#moodText").textContent = curMood.m;
    mb.textContent = curMood.b;
    box.hidden = false;
    box.style.animation = "none"; box.offsetHeight; box.style.animation = "";
    box.scrollIntoView({ behavior: "smooth", block: "center" });
  }));

  /* ---------- Hug ---------- */
  const hug = $("#hug");
  const closeHug = () => hug.classList.remove("on");
  mb.addEventListener("click", () => {
    if (curMood && curMood.hug) {
      hug.classList.add("on");
      setTimeout(closeHug, 3200);
    } else {
      $("#garden").scrollIntoView({ behavior: "smooth" });
    }
  });
  hug.addEventListener("click", closeHug);

  /* ---------- Memory modal ---------- */
  const modal = $("#modal"), mImg = $("#mImg");
  const closeModal = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); };
  $$(".gallery .polaroid").forEach((p) => p.addEventListener("click", () => {
    mImg.src = p.dataset.img;
    mImg.hidden = false;
    mImg.onerror = () => (mImg.hidden = true); // foto belum ada
    $("#mTitle").textContent = p.dataset.title;
    $("#mText").textContent = p.dataset.text;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }));
  $$("[data-close]").forEach((el) => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeModal(); closeHug(); }
  });

  /* ---------- Flower -> meaning -> bridge -> final ---------- */
  const flower = $("#flowerBtn");
  flower.addEventListener("click", () => {
    if (flower.classList.contains("bloom")) return;
    flower.classList.add("bloom");
    $("#flowerHint").hidden = true;
    $("#flowerName").hidden = false;
    setTimeout(() => {
      ["meaning", "bridge", "final"].forEach((id) => {
        const s = $("#" + id);
        s.hidden = false;
        watch(s);
      });
      $("#meaning").scrollIntoView({ behavior: "smooth" });
    }, 2800);
  });
});
