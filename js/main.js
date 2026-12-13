// Classic Curtains: small progressive enhancements. The site works without JS.
(function () {
  "use strict";

  // Business WhatsApp number in international format, digits only.
  var WHATSAPP_NUMBER = "971504804842";

  document.documentElement.classList.remove("no-js");

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Header shadow on scroll
  var header = document.getElementById("header");
  var onScroll = function () {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile navigation
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  var setNav = function (open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", function () {
    setNav(!nav.classList.contains("is-open"));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setNav(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setNav(false);
  });

  // Reveal on scroll
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach(function (el, i) {
      // light stagger for items in the same grid
      el.style.transitionDelay = (i % 3) * 80 + "ms";
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Booking form: GitHub Pages has no backend, so the request opens WhatsApp with a pre-filled message
  var form = document.getElementById("bookingForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var valid = true;

      ["name", "phone"].forEach(function (key) {
        var input = form.elements[key];
        var field = input.closest(".field");
        var ok = String(data.get(key) || "").trim().length >= 2;
        field.classList.toggle("is-invalid", !ok);
        if (!ok && valid) { input.focus(); valid = false; }
      });
      if (!valid) return;

      var lines = [
        "Hi Classic Curtains, I'd like to book a free measurement.",
        "",
        "Name: " + data.get("name").trim(),
        "Phone: " + data.get("phone").trim(),
        "Emirate: " + data.get("emirate"),
        "Interested in: " + data.get("product")
      ];
      var msg = String(data.get("message") || "").trim();
      if (msg) lines.push("Details: " + msg);

      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });

    form.addEventListener("input", function (e) {
      var field = e.target.closest(".field");
      if (field) field.classList.remove("is-invalid");
    });
  }

  // Gallery lightbox
  var box = document.getElementById("lightbox");
  var buttons = document.querySelectorAll(".gallery__btn");
  if (box && buttons.length && typeof box.showModal === "function") {
    var boxImg = document.getElementById("lightboxImg");
    var boxCap = document.getElementById("lightboxCap");
    var current = 0;

    var show = function (i) {
      current = (i + buttons.length) % buttons.length;
      var img = buttons[current].querySelector("img");
      boxImg.src = img.currentSrc || img.src;
      boxImg.alt = img.alt;
      boxCap.textContent = buttons[current].parentNode.querySelector("figcaption").textContent;
    };

    buttons.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        show(i);
        box.showModal();
      });
    });

    box.addEventListener("click", function (e) {
      var step = e.target.closest("[data-step]");
      if (step) return show(current + Number(step.dataset.step));
      if (e.target.closest("[data-close]") || e.target === box) box.close();
    });

    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });

    // swipe on touch screens
    var startX = null;
    box.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
      startX = null;
    });
  }

  // Shop map: load the Google Map on the real site. Where the page sits inside
  // another site's frame (e.g. a preview tool), embedded maps are usually blocked,
  // so keep the map-style backdrop instead of showing a browser error.
  var mapFrame = document.querySelector(".map__frame[data-src]");
  if (mapFrame) {
    var framed = true;
    try { framed = window.self !== window.top; } catch (err) { framed = true; }
    if (framed) mapFrame.closest(".map").classList.add("map--static");
    else mapFrame.src = mapFrame.dataset.src;
  }
})();
