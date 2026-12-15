// إضافات: أسئلة الشات بوت، زرار المسح، صوت الروبوت
(() => {
  const q = (s) => document.querySelector(s),
    A = () => lang === "ar";
  // question bank: section, Arabic Q, Arabic A, English Q, English A
  const KB = [
    [
      "why",
      "إيه هو الموقع ده؟",
      "تجربة رقمية بتقرّبك من تراث مصر: عدسة للنقوش، أطلس زمني، معبد الشمس ورحلات.",
      "What is this website?",
      "A digital experience of Egypt's heritage: an inscription lens, a time atlas, the Sun Temple and journeys.",
    ],
    [
      "why",
      "إيه علاقة الموقع برؤية مصر 2030؟",
      "رؤية 2030 أطلقتها مصر سنة 2016 للتنمية المستدامة. الموقع بيخدم أهدافها في الثقافة والتحول الرقمي والسياحة.",
      "How does it relate to Egypt Vision 2030?",
      "Vision 2030, launched in 2016, is Egypt's sustainable development plan. The site supports its culture, digital and tourism goals.",
    ],
    [
      "why",
      "إيه دور الذكاء الاصطناعي هنا؟",
      "في النسخة الحالية محاكاة. في النسخة الكاملة هيحلل صور النقوش ويقترح ترميمها ويرد على الأسئلة.",
      "What does AI do here?",
      "Today it is simulated. A full version would analyse inscription photos, suggest restorations and answer questions.",
    ],
    [
      "lens",
      "أستخدم عدسة الهيروغليفية إزاي؟",
      "اختار نقش، اضغط «المسح الذكي»، وبعدين حرك السلايدر تقارن الأصل بالمستعاد.",
      "How do I use the Lens?",
      "Pick an inscription, press Scan with AI, then drag the slider to compare.",
    ],
    [
      "lens",
      "الألوان المستعادة دي حقيقية؟",
      "لأ، دي صور تخيلية بالذكاء الاصطناعي. الترميم الحقيقي محتاج دراسة بقايا الأصباغ ومراجعة خبراء.",
      "Are the restored colours real?",
      "No. They are AI-imagined pictures. Real restoration needs pigment study and expert review.",
    ],
    [
      "lens",
      "إيه هي الهيروغليفية؟",
      "نظام كتابة مصري قديم فيه رموز للأصوات ورموز للمعاني.",
      "What are hieroglyphs?",
      "An ancient Egyptian script mixing sound signs and meaning signs.",
    ],
    [
      "lens",
      "مين فك رموز الهيروغليفية؟",
      "الفرنسي شامبليون سنة 1822، بمساعدة حجر رشيد.",
      "Who deciphered hieroglyphs?",
      "Jean-François Champollion in 1822, helped by the Rosetta Stone.",
    ],
    [
      "cartouche",
      "إيه هو الخرطوش؟",
      "إطار بيضاوي كان بيحيط باسم الملك رمزًا للحماية.",
      "What is a cartouche?",
      "An oval frame around a royal name, a sign of protection.",
    ],
    [
      "cartouche",
      "اسمي بالهيروغليفي دقيق؟",
      "هو تقريب صوتي بالحروف، مش ترجمة علمية لاسمك.",
      "Is my name exact?",
      "It is an approximate sound-by-sound spelling, not a scholarly translation.",
    ],
    [
      "atlas",
      "إيه فايدة أطلس الزمن؟",
      "بيوريك عصور الحضارة المصرية وأماكنها على الخريطة.",
      "What is the Time Atlas?",
      "It shows Egypt's eras and places on a map.",
    ],
    [
      "atlas",
      "الأهرامات اتبنت امتى؟",
      "أهرامات الجيزة اتبنت في الدولة القديمة، من حوالي 4500 سنة.",
      "When were the pyramids built?",
      "The Giza pyramids date to the Old Kingdom, about 4,500 years ago.",
    ],
    [
      "visions",
      "تعامد الشمس بيحصل امتى؟",
      "يوم 22 فبراير و22 أكتوبر تقريبًا، في معبد أبو سمبل.",
      "When is the sun alignment?",
      "Around 22 February and 22 October at Abu Simbel.",
    ],
    [
      "visions",
      "الشمس بتنور مين في المعبد؟",
      "بتنور تماثيل رمسيس التاني وآمون رع ورع حور آختي، وبتاح بيفضل تقريبًا في الضل.",
      "Which statues are lit?",
      "Ramses II, Amun-Ra and Ra-Horakhty; Ptah stays mostly in shadow.",
    ],
    [
      "visions",
      "المعبد اتنقل ليه؟",
      "اتنقل في الستينات لإنقاذه من مياه بحيرة ناصر بعد بناء السد العالي.",
      "Why was the temple moved?",
      "In the 1960s, to save it from Lake Nasser after the High Dam.",
    ],
    [
      "journeys",
      "أحجز رحلة إزاي؟",
      "دلوقتي تقدر تستكشف مسار الرحلة. الحجز الفعلي محتاج شراكة مع شركات سياحة.",
      "How do I book a journey?",
      "You can explore routes now. Real booking would need tourism partners.",
    ],
    [
      "journeys",
      "أحسن وقت لزيارة الأقصر وأسوان؟",
      "من أكتوبر لأبريل، الجو ألطف.",
      "Best time to visit Luxor and Aswan?",
      "October to April, when it is cooler.",
    ],
    [
      "heritage",
      "إيه الآثار المصرية اللي برة مصر؟",
      "منها حجر رشيد في المتحف البريطاني ورأس نفرتيتي في برلين.",
      "Which artifacts are abroad?",
      "Including the Rosetta Stone in London and Nefertiti's bust in Berlin.",
    ],
    [
      "heritage",
      "المتحف المصري الكبير فين؟",
      "جنب أهرامات الجيزة، واتفتح رسميًا في نوفمبر 2025.",
      "Where is the Grand Egyptian Museum?",
      "Next to the Giza pyramids; it officially opened in November 2025.",
    ],
    [
      "lab",
      "إيه هي العضوية؟",
      "اشتراك مقترح بيمول المشروع: مستكشف مجاني، دارس 9$، راعي 29$ شهريًا.",
      "What is membership?",
      "A proposed subscription funding the project: Explorer free, Scholar $9, Patron $29 a month.",
    ],
    [
      "lab",
      "هل بيتم خصم فلوس دلوقتي؟",
      "لأ، ده نموذج أولي ومفيش أي دفع.",
      "Am I charged now?",
      "No. This is a prototype with no payments.",
    ],
    [
      "lab",
      "المدارس تستفيد إزاي؟",
      "تطلب تجربة للعدسة في الفصل بمحتوى عربي وإنجليزي.",
      "How can schools use it?",
      "They can request a classroom pilot with bilingual content.",
    ],
    [
      "lab",
      "بياناتي بتروح فين؟",
      "النسخة دي مفيهاش سيرفر يجمع البيانات. النسخة الكاملة لازم يبقى ليها سياسة خصوصية.",
      "What happens to my data?",
      "This version has no server collecting it. A full one would need a privacy policy.",
    ],
  ];
  const ans = (r) => (A() ? r[2] : r[4]),
    ask = (r) => (A() ? r[1] : r[3]);
  const norm = (s) =>
    s
      .toLowerCase()
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/[^\p{L}\p{N} ]/gu, "");
  const words = (s) =>
    norm(s)
      .split(" ")
      .filter((w) => w.length > 2)
      .map((w) => w.replace(/^ال/, ""));
  const old = localAnswer;
  localAnswer = (s) => {
    let best,
      sc = 0;
    const u = words(s);
    KB.forEach((r) => {
      for (const x of [r[1], r[3]]) {
        if (norm(x) === norm(s)) {
          best = r;
          sc = 99;
        }
        const k = words(x),
          n = k.filter((w) => u.includes(w)).length;
        if (n >= 2 && n / k.length > sc) {
          sc = n / k.length;
          best = r;
        }
      }
    });
    return best && sc >= 0.5 ? ans(best) : old(s);
  };
  let sec = "why",
    page = 0;
  renderChips = () => {
    const l = KB.filter((r) => r[0] === sec);
    const c = l.slice(page, page + 3).map(ask);
    q("#chatChips").innerHTML =
      c.map((x) => `<button>${x}</button>`).join("") +
      `<button data-more>${A() ? "أسئلة تانية ↻" : "More ↻"}</button>`;
    q("#chatChips")
      .querySelectorAll("button")
      .forEach(
        (b) =>
          (b.onclick = () => {
            if ("more" in b.dataset) {
              page += 3;
              if (page >= l.length) {
                page = 0;
                const ids = [...new Set(KB.map((r) => r[0]))];
                sec = ids[(ids.indexOf(sec) + 1) % ids.length];
              }
              renderChips();
            } else sendChat(b.textContent);
          }),
      );
  };
  const here = () => {
    let s = "why";
    [...new Set(KB.map((r) => r[0]))].forEach((id) => {
      const e = document.getElementById(id);
      if (e && e.getBoundingClientRect().top < innerHeight / 2) s = id;
    });
    if (s !== sec) {
      sec = s;
      page = 0;
      renderChips();
    }
  };
  addEventListener("scroll", here, { passive: true });
  renderChips();
  // scan: show original, scan, then reveal the restored side
  const slider = q("#compare");
  let anim = 0;
  const set = (v) => {
    slider.value = v;
    setCompare(v);
  };
  q("#scanBtn").onclick = () => {
    cancelAnimationFrame(anim);
    clearTimeout(anim.t);
    set(100);
    q("#scan").classList.add("on");
    const btn = q("#scanBtn");
    btn.disabled = true;
    setTimeout(() => {
      q("#scan").classList.remove("on");
      btn.disabled = false;
      const t0 = performance.now();
      const f = (now) => {
        const p = Math.min(1, (now - t0) / 1400);
        set(100 - 100 * p);
        if (p < 1) anim = requestAnimationFrame(f);
      };
      anim = requestAnimationFrame(f);
    }, 1400);
  };
  slider.addEventListener("input", () => cancelAnimationFrame(anim));
  // robot-style voice with pause
  const pause = document.createElement("button");
  pause.id = "audioPause";
  pause.className = "btn btn-gold btn-sm";
  document.body.append(pause);
  let parts = [],
    i = 0,
    paused = false,
    run = 0,
    code = "en-US",
    ac;
  const label = () =>
    (pause.textContent = paused
      ? A()
        ? "▶ كمّل"
        : "▶ Resume"
      : A()
        ? "⏸ وقّف مؤقتًا"
        : "⏸ Pause");
  const beep = () => {
    try {
      ac = ac || new AudioContext();
      [660, 990, 780].forEach((f, k) => {
        const o = ac.createOscillator(),
          g = ac.createGain(),
          s = ac.currentTime + k * 0.09;
        o.type = "square";
        o.frequency.value = f;
        g.gain.value = 0.04;
        o.connect(g).connect(ac.destination);
        o.start(s);
        o.stop(s + 0.07);
      });
    } catch (e) {}
  };
  const off = () => {
    pause.classList.remove("on");
    q("#audioStop").classList.remove("on");
  };
  const next = (id) => {
    if (id !== run || paused) return;
    if (i >= parts.length) return off();
    const u = new SpeechSynthesisUtterance(parts[i]);
    u.lang = code;
    u.pitch = i % 2 ? 1.6 : 1.95;
    u.rate = 1.02;
    u.onend = () => {
      if (id === run && !paused) {
        i++;
        next(id);
      }
    };
    u.onerror = () => {
      if (id === run && !paused) off();
    };
    speechSynthesis.speak(u);
  };
  stopAudio = () => {
    run++;
    paused = false;
    if (window.speechSynthesis) speechSynthesis.cancel();
    off();
  };
  speak = (text, l = "en-US") => {
    if (!window.speechSynthesis) {
      toast(t("toast.speech"));
      return;
    }
    stopAudio();
    code = l;
    parts = text.match(/[^.!?…،,؟]+[.!?…،,؟]*/g) || [text];
    i = 0;
    label();
    pause.classList.add("on");
    q("#audioStop").classList.add("on");
    beep();
    const id = run;
    setTimeout(() => next(id), 350);
  };
  pause.onclick = () => {
    paused = !paused;
    run++;
    speechSynthesis.cancel();
    label();
    if (!paused) next(run);
  };
  q("#audioStop").onclick = () => stopAudio();
})();
