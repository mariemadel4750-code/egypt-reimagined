// الحركة: الشمس حوالين أبو الهول، اللوجو، ومعبد الشمس
(() => {
  const q = (s) => document.querySelector(s),
    c = (v) => Math.min(1, Math.max(0, v));
  const track = q("#heroTrack"),
    art = q(".heroart"),
    ra = q("#ra"),
    orb = q("#orbit"),
    sec = q("#visions");
  function tick() {
    const extra = track.offsetHeight - track.firstElementChild.offsetHeight;
    const p = c(
      extra > 50
        ? (70 - track.getBoundingClientRect().top) / extra
        : scrollY / 600,
    );
    const a = Math.PI * (1.05 + p * 1.1),
      w = art.clientWidth,
      h = art.clientHeight;
    ra.style.transform = `translate(${w / 2 + Math.cos(a) * w * 0.52 - 45}px,${h * 0.55 + Math.sin(a) * h * 0.52 - 45}px)`;
    art.style.setProperty("--night", c((p - 0.45) * 1.8));
    orb.style.rotate = p * 200 + "deg";
  }
  addEventListener("scroll", tick, { passive: true });
  addEventListener("resize", tick);
  tick();
  const AXIS = 101.5,
    R = Math.PI / 180,
    ar = () => document.documentElement.lang === "ar";
  const sunAz = (d) => {
    const n = d - 1.5,
      g = (357.53 + 0.9856 * n) * R,
      l = (280.46 + 0.98565 * n) * R + 1.915 * R * Math.sin(g);
    return Math.acos((0.3978 * Math.sin(l)) / Math.cos(22.34 * R)) / R;
  };
  const dateTxt = (d) =>
    new Date(2027, 0, Math.round(d)).toLocaleDateString(
      ar() ? "ar-EG" : "en-GB",
      { day: "numeric", month: "short" },
    );
  const hit = (d) => [53, 295].some((x) => Math.abs(d - x) <= 1.5);
  const day = q("#day");
  let cur = 204,
    goal = 204,
    playing = false,
    raf = 0,
    born = 0;
  function draw() {
    const off = sunAz(cur) - AXIS,
      u = (sunAz(cur) - 90) / 27,
      x = 420 + u * 190,
      y = 62 + u * u * 48,
      tx = 400 + off * 9,
      on = hit(Math.round(cur));
    q("#sun").setAttribute("transform", `translate(${x} ${y})`);
    q("#beam").setAttribute(
      "points",
      `${x - 14},${y} ${x + 14},${y} ${tx + 38},400 ${tx - 38},400`,
    );
    q("#beam").style.opacity = on ? 0.6 : 0.22;
    q("#idol").style.opacity = Math.max(0.3, 1 - Math.abs(off) / 8);
    day.value = Math.round(cur);
    q("#date").textContent = dateTxt(cur);
    q("#state").textContent = on
      ? ar()
        ? "النور في قدس الأقداس"
        : "Light in the sanctuary"
      : ar()
        ? "النور على الحيطة"
        : "Light on the wall";
  }
  function step() {
    if (playing) {
      cur = cur >= 365 ? 1 : Math.min(365, cur + 0.9);
      goal = cur;
    } else cur += (goal - cur) * 0.07;
    const done = !playing && Math.abs(goal - cur) < 0.3;
    if (done) cur = goal;
    draw();
    raf = done ? 0 : requestAnimationFrame(step);
  }
  const run = () => {
    if (!raf) raf = requestAnimationFrame(step);
  };
  const go = (d) => {
    playing = false;
    goal = d;
    run();
  };
  q("#play").onclick = () => {
    playing = !playing;
    goal = cur;
    run();
  };
  document
    .querySelectorAll("[data-d]")
    .forEach((b) => (b.onclick = () => go(+b.dataset.d)));
  day.oninput = () => {
    playing = false;
    cur = goal = +day.value;
    draw();
  };
  function bday() {
    if (!born) return;
    const near = Math.min(Math.abs(born - 53), Math.abs(born - 295));
    q("#bdOut").textContent = hit(born)
      ? ar()
        ? "يوم ميلادك وقت التعامد!"
        : "Your birthday falls on the alignment!"
      : ar()
        ? `أقرب تعامد ليوم ميلادك على بعد ${near} يوم`
        : `Days between your birthday and the nearest alignment: ${near}`;
    q("#save").hidden = false;
  }
  q("#bd").onchange = (e) => {
    if (!e.target.value) return;
    const [, mm, dd] = e.target.value.split("-").map(Number);
    born = Math.round(
      (Date.UTC(2027, mm - 1, dd) - Date.UTC(2027, 0, 0)) / 864e5,
    );
    bday();
    go(born);
  };
  q("#save").onclick = () => {
    cur = goal = born;
    draw();
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement("canvas");
      cv.width = 800;
      cv.height = 600;
      const c2 = cv.getContext("2d");
      c2.drawImage(img, 0, 0, 800, 520);
      c2.fillStyle = "#1c0f08";
      c2.fillRect(0, 520, 800, 80);
      c2.fillStyle = "#f5dfb8";
      c2.textAlign = "center";
      c2.direction = ar() ? "rtl" : "ltr";
      c2.font = "22px sans-serif";
      c2.fillText(
        dateTxt(born) + " · " + q("#bdOut").textContent,
        400,
        555,
        760,
      );
      c2.fillText("Egypt Reimagined", 400, 585);
      const a = document.createElement("a");
      a.href = cv.toDataURL();
      a.download = "my-sun.png";
      a.click();
    };
    img.src =
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(new XMLSerializer().serializeToString(q("#temple")));
  };
  const refresh = () => {
    draw();
    bday();
  };
  refresh();
  new MutationObserver(refresh).observe(document.documentElement, {
    attributeFilter: ["lang"],
  });
  const logo = q("#logoCard");
  logo.onclick = () => {
    const b = q("#visionBand");
    b.classList.remove("in");
    void b.offsetWidth;
    b.classList.add("in");
  };
})();
