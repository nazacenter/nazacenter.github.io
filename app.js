(() => {
  const { whatsapp, groups, products } = window.NAZA;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const waLink = (item) =>
    `https://wa.me/${whatsapp}?text=${encodeURIComponent(
      item ? `مرحبا نازا سنتر، بدي أطلب:\n${item}` : "مرحبا نازا سنتر، بدي أستفسر عن جهاز"
    )}`;
  $$("[data-wa]").forEach((a) => (a.href = waLink(a.dataset.wa)));

  /* ---------- العروض ---------- */
  const shelf = $(".shelf");
  const filters = $(".filters");

  const priceHTML = ({ price, was }) =>
    price == null
      ? `<p class="price ask">اسأل عن السعر</p>`
      : `<p class="price"><b>${price}</b> دينار ${was ? `<s aria-label="بدل ${was} دينار">${was}</s>` : ""}</p>`;

  const orderText = (p, v) =>
    `${p.name}${v.label ? `، ${v.label}` : ""}\n` +
    (v.price == null ? "كم السعر؟" : `السعر المعروض: ${v.price} دينار`);

  function card(p) {
    const el = document.createElement("article");
    el.className = `item ${p.layout}`;
    el.id = `p-${p.id}`;
    el.dataset.group = p.group;
    el.innerHTML = `
      <div class="pic"><img src="${p.img}" width="${p.w}" height="${p.h}" alt="${p.name}" loading="lazy"></div>
      <div class="info">
        <h3>${p.name}</h3>
        <ul class="specs">${p.specs.map((s) => `<li>${s}</li>`).join("")}</ul>
        ${p.sizes ? `<div class="sizes" role="group" aria-label="اختار الحجم">${p.sizes
          .map((s, i) => `<button type="button" aria-pressed="${i === 0}">${s.label}</button>`).join("")}</div>` : ""}
        <p class="note"></p>
        <div class="buy"><div class="price-slot"></div><a class="btn btn-black" target="_blank" rel="noopener">${
          p.price === null ? "اسأل" : "اطلب"} عالواتساب</a></div>
      </div>`;
    const show = (v) => {
      $(".price-slot", el).innerHTML = priceHTML(v);
      $(".note", el).textContent = [v.extra, p.note].filter(Boolean).join("، ");
      $(".btn", el).href = waLink(orderText(p, v));
    };
    const buttons = $$(".sizes button", el);
    buttons.forEach((b, i) =>
      b.addEventListener("click", () => {
        buttons.forEach((x) => x.setAttribute("aria-pressed", x === b));
        show(p.sizes[i]);
      })
    );
    show(p.sizes ? p.sizes[0] : p);
    return el;
  }
  shelf.append(...products.map(card));

  function applyFilter(id) {
    shelf.classList.toggle("filtered", id !== "all");
    $$(".item", shelf).forEach((el) => (el.hidden = id !== "all" && el.dataset.group !== id));
    $$("button", filters).forEach((b) => b.setAttribute("aria-pressed", b.dataset.id === id));
  }
  groups.forEach((g) => {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.id = g.id;
    b.textContent = g.name;
    b.addEventListener("click", () => applyFilter(g.id));
    filters.append(b);
  });
  applyFilter("all");
  // الروابط من مشهد البيت لازم توصل للجهاز حتى لو في فلتر شغال
  $$('a[href^="#p-"]').forEach((a) => a.addEventListener("click", () => applyFilter("all")));

  /* ---------- البيت بيضوي مع النزول ---------- */
  const house = $(".house");
  const stage = $(".stage");
  const scene = $(".scene");
  const caps = $$(".cap");
  const sw = $(".switch");
  const zone = Object.fromEntries($$(".lit").map((z) => [z.dataset.zone, z]));
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let forced = false;

  const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
  const ramp = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };
  // نقاط الكاميرا: [التقدم، مركز المشهد]
  const path = [[0, .27], [.16, .25], [.34, .25], [.46, .675], [.56, .675], [.68, .9], [.78, .9], [.92, .55], [1, .55]];
  const camera = (p) => {
    for (let i = 1; i < path.length; i++)
      if (p <= path[i][0]) {
        const [a, x] = path[i - 1], [b, y] = path[i];
        return x + (y - x) * ramp(p, a, b);
      }
    return .55;
  };

  function draw() {
    const run = house.offsetHeight - stage.offsetHeight;
    const p = run > 0 ? clamp(-house.getBoundingClientRect().top / run) : 0;
    const on = forced || still.matches;
    zone.screen.style.opacity = 1;
    zone.tv.style.opacity = on ? 1 : .3 + .7 * ramp(p, .1, .2);
    zone.desk.style.opacity = on ? 1 : ramp(p, .3, .4);
    zone.cool.style.opacity = on ? 1 : ramp(p, .38, .47);
    zone.wash.style.opacity = on ? 1 : ramp(p, .6, .69);
    zone.all.style.opacity = on ? 1 : ramp(p, .8, .9);

    const view = stage.clientWidth, w = scene.offsetWidth;
    const x = clamp(camera(p) * w - view / 2, 0, Math.max(0, w - view));
    scene.style.transform = `translate3d(${-x}px,0,0)`;

    const step = p < .1 ? 0 : p < .36 ? 1 : p < .58 ? 2 : p < .8 ? 3 : 4;
    caps.forEach((c) => c.classList.toggle("is-on", +c.dataset.step === step));
    $(".top").classList.toggle("solid", house.getBoundingClientRect().bottom < 90);
  }
  let queued = false;
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; draw(); });
  };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  still.addEventListener("change", queue);
  sw.addEventListener("click", () => {
    forced = !forced;
    sw.setAttribute("aria-checked", forced);
    draw();
  });
  draw();

  /* ---------- مفتوح هلأ؟ (بتوقيت عمّان) ---------- */
  function openState() {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Amman", weekday: "short", hour: "2-digit", hourCycle: "h23" })
        .formatToParts(new Date()).map((x) => [x.type, x.value])
    );
    const hour = +parts.hour, start = parts.weekday === "Fri" ? 15 : 10;
    const open = hour >= start && hour < 22;
    $(".open-now").classList.toggle("is-open", open);
    $(".open-text").textContent = open
      ? "فاتحين هلأ، لحد الساعة 10 المسا"
      : hour < start
        ? `مسكرين هلأ، بنفتح اليوم الساعة ${start === 15 ? "3 العصر" : "10 الصبح"}`
        : `مسكرين هلأ، بنفتح بكرا الساعة ${parts.weekday === "Thu" ? "3 العصر" : "10 الصبح"}`;
  }
  openState();
  setInterval(openState, 60000);
})();
