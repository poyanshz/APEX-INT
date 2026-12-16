/* APEX INT. digital card — content comes from config.json */
(() => {
  "use strict";

  const ICONS = {
    phone: "M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z",
    pin: "M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z",
    copy: "M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z",
    contact: "M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z",
    share: "M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81a3 3 0 1 0-3-3c0 .24.04.47.09.7L8.04 9.81A3 3 0 1 0 6 15a2.99 2.99 0 0 0 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65a2.92 2.92 0 1 0 2.92-2.92z",
    download: "M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z",
    globe: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.93 6h-2.95a15.65 15.65 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.93 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82A14.7 14.7 0 0 1 12 4.04zM4.26 14a8.2 8.2 0 0 1 0-4h3.38a16.5 16.5 0 0 0 0 4H4.26zm.82 2h2.95c.32 1.25.77 2.45 1.38 3.56A8.03 8.03 0 0 1 5.08 16zm2.95-8H5.08a8.03 8.03 0 0 1 4.33-3.56A15.65 15.65 0 0 0 8.03 8zM12 19.96a14.7 14.7 0 0 1-1.91-3.96h3.82A14.7 14.7 0 0 1 12 19.96zM14.34 14H9.66a14.7 14.7 0 0 1 0-4h4.68a14.7 14.7 0 0 1 0 4zm.25 5.56c.61-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56zM16.36 14a16.5 16.5 0 0 0 0-4h3.38a8.2 8.2 0 0 1 0 4h-3.38z",
    instagram: "M7.03.084c-1.28.06-2.15.264-2.91.563-.79.308-1.46.72-2.12 1.388-.67.668-1.08 1.337-1.38 2.127-.3.764-.5 1.637-.55 2.914-.06 1.278-.07 1.688-.06 4.947.006 3.259.02 3.667.08 4.947.06 1.277.264 2.148.564 2.911.308.789.72 1.457 1.388 2.123.668.666 1.337 1.074 2.129 1.38.763.295 1.636.496 2.913.552 1.277.056 1.688.069 4.946.063 3.258-.006 3.668-.02 4.948-.081 1.28-.061 2.147-.265 2.91-.563.789-.309 1.458-.72 2.123-1.388.665-.668 1.075-1.338 1.38-2.128.296-.763.497-1.636.552-2.912.056-1.281.07-1.69.063-4.948-.006-3.258-.021-3.667-.082-4.947-.06-1.28-.264-2.148-.563-2.911-.308-.789-.72-1.457-1.388-2.123C21.3 1.33 20.63.92 19.84.616 19.074.321 18.2.12 16.925.065 15.647.01 15.236-.005 11.977.001 8.718.008 8.31.022 7.03.084m.14 21.693c-1.17-.05-1.805-.245-2.229-.408-.56-.216-.96-.477-1.382-.895-.422-.418-.681-.818-.9-1.378-.164-.423-.362-1.058-.417-2.228-.06-1.265-.072-1.644-.079-4.848-.007-3.204.005-3.583.06-4.848.05-1.169.246-1.805.408-2.228.216-.561.476-.96.895-1.382.419-.422.818-.681 1.378-.9.423-.165 1.058-.361 2.227-.417 1.266-.06 1.645-.072 4.848-.079 3.203-.007 3.584.005 4.85.06 1.169.051 1.805.245 2.228.408.56.216.96.476 1.382.895.421.42.681.818.9 1.379.165.421.362 1.056.417 2.226.06 1.266.074 1.645.08 4.848.005 3.203-.006 3.584-.061 4.848-.051 1.17-.245 1.806-.408 2.23-.216.56-.477.96-.896 1.381-.419.422-.818.681-1.378.9-.422.165-1.058.362-2.226.418-1.266.059-1.645.072-4.85.079-3.204.007-3.582-.006-4.848-.061M16.953 5.586a1.44 1.44 0 1 0 1.437-1.442 1.44 1.44 0 0 0-1.437 1.442M5.839 12.012c.006 3.403 2.77 6.156 6.173 6.15 3.402-.007 6.157-2.77 6.15-6.174-.006-3.403-2.77-6.156-6.174-6.15-3.403.007-6.156 2.771-6.15 6.174M8 12.008a4 4 0 1 1 4.008 3.992A4 4 0 0 1 8 12.008",
    whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z",
    telegram: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z",
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const svg = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${ICONS[name] || ICONS.globe}"/></svg>`;

  function paintIcons() {
    document.querySelectorAll("[data-icon]").forEach((el) => {
      el.innerHTML = svg(el.dataset.icon);
    });
  }

  let toastTimer;
  function toast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.hidden = true), 2200);
  }

  async function copy(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      toast(okMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); toast(okMsg); } catch { toast("کپی نشد"); }
      ta.remove();
    }
  }

  /* ---------- render ---------- */
  function render(cfg) {
    document.title = cfg.title ? `${cfg.name} — ${cfg.title}` : (cfg.name || "کارت دیجیتال");
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = cfg.tagline || "";

    $("name").textContent = cfg.name || "";
    if ($("title")) $("title").textContent = cfg.title || "";
    $("tagline").textContent = cfg.tagline || "";
    $("footerNote").textContent = cfg.footerNote || "";

    const avatar = $("avatar");
    if (cfg.avatar || cfg.logo) avatar.src = cfg.avatar || cfg.logo;
    avatar.alt = cfg.name ? `لوگوی ${cfg.name}` : "لوگو";
    avatar.addEventListener("error", () => { avatar.src = "icons/icon-512.png"; }, { once: true });

    /* phone */
    const tel = `tel:${String(cfg.phone || "").replace(/\s/g, "")}`;
    if (cfg.phone) {
      $("btnCall").href = tel;
    } else {
      $("btnCall").hidden = true;
    }

    /* whatsapp quick tile */
    const waBtn = $("btnWhatsapp");
    if (cfg.whatsapp) {
      const a = document.createElement("a");
      a.className = "tile";
      a.href = `https://wa.me/${String(cfg.whatsapp).replace(/[^\d]/g, "")}`;
      a.target = "_blank";
      a.rel = "noopener";
      a.innerHTML = `<span class="tile-ic" data-icon="whatsapp"></span><span class="tile-tx">واتساپ</span>`;
      a.querySelector(".tile-ic").innerHTML = svg("whatsapp");
      waBtn.replaceWith(a);
    } else {
      waBtn.addEventListener("click", () => toast("واتساپ به‌زودی فعال می‌شود"));
    }

    /* discount button */
    if (cfg.discountUrl) $("btnDiscount").href = cfg.discountUrl;

    /* services */
    const services = $("services");
    if (Array.isArray(cfg.services) && cfg.services.length) {
      services.innerHTML = cfg.services.map((s) => `<li>${esc(s)}</li>`).join("");
    } else if ($("servicesBlock")) {
      $("servicesBlock").hidden = true;
    }

    /* address */
    if (cfg.location) {
      $("locationText").textContent = cfg.location;
      $("locationBlock").hidden = false;
      $("btnAddress").addEventListener("click", () => {
        if (cfg.mapUrl) window.open(cfg.mapUrl, "_blank", "noopener");
        else copy(cfg.location, "آدرس کپی شد");
      });
    } else {
      $("btnAddress").hidden = true;
    }

    /* socials */
    const wrap = $("socials");
    const list = Array.isArray(cfg.socials) ? cfg.socials : [];
    if (list.length) {
      wrap.innerHTML = list.map((s) => {
        const type = s.type || "website";
        const ic = ICONS[type] ? type : "globe";
        const label = esc(s.label || type);
        const inner = `${svg(ic)}<span class="soc-lb">${label}</span>`;
        if (s.url) {
          return `<a class="soc" href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${label}" title="${label}">${inner}</a>`;
        }
        return `<button class="soc soc-soon" type="button" data-label="${label}" aria-label="${label} — به‌زودی" title="${label} — به‌زودی">${inner}</button>`;
      }).join("");
      wrap.querySelectorAll(".soc-soon").forEach((btn) => {
        btn.addEventListener("click", () => toast(`${btn.dataset.label} به‌زودی فعال می‌شود`));
      });
    } else {
      $("socialBlock").hidden = true;
    }

    /* vCard */
    $("btnVcard").addEventListener("click", () => {
      const full = (cfg.name || "").trim();
      const parts = full.split(/\s+/);
      const family = parts.length > 1 ? parts.pop() : full;
      const given = parts.join(" ");
      const lines = [
        "BEGIN:VCARD",
        "VERSION:3.0",
        `N;CHARSET=UTF-8:${family};${given};;;`,
        `FN;CHARSET=UTF-8:${full}`,
      ];
      if (cfg.nameEn) lines.push(`NICKNAME;CHARSET=UTF-8:${cfg.nameEn}`);
      if (cfg.title) lines.push(`TITLE;CHARSET=UTF-8:${cfg.title}`);
      if (cfg.phone) lines.push(`TEL;TYPE=CELL:${cfg.phone}`);
      if (cfg.location) lines.push(`ADR;TYPE=WORK;CHARSET=UTF-8:;;${cfg.location};;;;`);
      if (cfg.siteUrl) lines.push(`URL:${cfg.siteUrl}`);
      (cfg.socials || []).forEach((s) => { if (s.url) lines.push(`X-SOCIALPROFILE;TYPE=${s.type}:${s.url}`); });
      lines.push("END:VCARD");
      const blob = new Blob(["\ufeff" + lines.join("\r\n")], { type: "text/vcard;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${(cfg.nameEn || cfg.name || "contact").replace(/[\\/:*?"<>|]/g, "-").replace(/\.+$/, "")}.vcf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast("مخاطب آماده ذخیره شد");
    });

    /* share */
    $("btnShare").addEventListener("click", async () => {
      const data = { title: cfg.name || document.title, text: cfg.tagline || cfg.title || "", url: location.href };
      try {
        if (navigator.share) await navigator.share(data);
        else await copy(location.href, "لینک کپی شد");
      } catch { /* cancelled */ }
    });
  }

  /* ---------- PWA install ---------- */
  let deferredPrompt = null;
  const isStandalone = () =>
    window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;

  function setupInstall() {
    const bar = $("installBar");
    const inline = $("btnInstallInline");
    if (isStandalone()) return;

    const ua = navigator.userAgent;
    const isIOS = /iphone|ipad|ipod/i.test(ua) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isAndroid = /android/i.test(ua);
    const dismissed = localStorage.getItem("install-dismissed") === "1";

    const modal = $("iosModal");
    const title = $("iosTitle");
    const steps = $("installSteps");
    const close = () => { modal.hidden = true; };

    const HELP = {
      ios: {
        title: "افزودن به صفحه اصلی آیفون",
        steps: [
          "در سافاری روی دکمهٔ <b>اشتراک‌گذاری</b> (مربع با فلش رو به بالا) بزنید.",
          "گزینهٔ <b>Add to Home Screen</b> را انتخاب کنید.",
          "روی <b>Add</b> بزنید؛ آیکون کارت روی صفحهٔ گوشی ظاهر می‌شود.",
        ],
      },
      android: {
        title: "نصب کارت روی اندروید",
        steps: [
          "منوی <b>⋮</b> مرورگر را باز کنید.",
          "گزینهٔ <b>نصب برنامه</b> یا <b>افزودن به صفحه اصلی</b> را بزنید.",
          "تأیید کنید؛ آیکون کارت روی صفحهٔ گوشی می‌آید.",
        ],
      },
      desktop: {
        title: "نصب کارت روی کامپیوتر",
        steps: [
          "در نوار آدرس، آیکون <b>نصب</b> (مانیتور با فلش) را بزنید.",
          "یا منوی <b>⋮</b> → <b>Install…</b> / <b>نصب برنامه</b> را انتخاب کنید.",
          "پنجرهٔ نصب را تأیید کنید؛ کارت مثل یک برنامه باز می‌شود.",
        ],
      },
    };

    function openHelp(kind) {
      const help = HELP[kind] || HELP.desktop;
      title.textContent = help.title;
      steps.innerHTML = help.steps.map((s) => `<li>${s}</li>`).join("");
      modal.hidden = false;
    }

    $("iosClose").addEventListener("click", close);
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });

    if (isIOS) {
      inline.hidden = false;
      inline.addEventListener("click", () => openHelp("ios"));
      return;
    }

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (dismissed) return;
      bar.hidden = false;
      document.body.classList.add("has-install-bar");
      inline.hidden = false;
    });

    const promptInstall = async () => {
      if (!deferredPrompt) return openHelp(isAndroid ? "android" : "desktop");
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      deferredPrompt = null;
      bar.hidden = true;
      document.body.classList.remove("has-install-bar");
      if (outcome === "accepted") toast("کارت نصب شد");
    };

    $("btnInstall").addEventListener("click", promptInstall);
    inline.addEventListener("click", promptInstall);
    $("btnInstallClose").addEventListener("click", () => {
      bar.hidden = true;
      document.body.classList.remove("has-install-bar");
      localStorage.setItem("install-dismissed", "1");
    });
    window.addEventListener("appinstalled", () => {
      bar.hidden = true;
      inline.hidden = true;
      document.body.classList.remove("has-install-bar");
    });
  }

  paintIcons();
  fetch("config.json", { cache: "no-cache" })
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(render)
    .catch(() => {
      console.error("config.json could not be loaded. Serve the folder over HTTP.");
      $("tagline").textContent = "تنظیمات بارگذاری نشد؛ پوشه را با وب‌سرور محلی باز کنید.";
    });

  setupInstall();

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
