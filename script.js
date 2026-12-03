document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu
  const menuBtn = document.querySelector(".menu-btn"), menu = document.getElementById("menu");
  if (menuBtn) menuBtn.addEventListener("click", () => menu.classList.toggle("open"));

  // Image slider (Home page)
  const slides = [...document.querySelectorAll(".slide")];
  if (slides.length) {
    let i = 0, timer;
    const count = document.querySelector(".count");
    const load = s => { if (s && s.dataset.img) { s.style.setProperty("--img", "url(" + s.dataset.img + ")"); delete s.dataset.img; } };
    const show = n => {
      i = (n + slides.length) % slides.length;
      load(slides[i]); load(slides[(i + 1) % slides.length]);
      slides.forEach((s, k) => s.classList.toggle("on", k === i));
      count.textContent = (i + 1) + " / " + slides.length;
    };
    const auto = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 5000); };
    document.querySelector(".prev").addEventListener("click", () => { show(i - 1); auto(); });
    document.querySelector(".next").addEventListener("click", () => { show(i + 1); auto(); });
    show(0); auto();
  }

  // Project filters (Projects page)
  const buttons = document.querySelectorAll(".filters button");
  buttons.forEach(b => b.addEventListener("click", () => {
    buttons.forEach(x => x.classList.remove("on")); b.classList.add("on");
    document.querySelectorAll(".project").forEach(c => {
      c.style.display = (b.dataset.filter === "all" || c.dataset.type === b.dataset.filter) ? "" : "none";
    });
  }));

  // Contact form (Contact Us page): sends the enquiry to Formspree, which emails it to the company
  const form = document.getElementById("contactForm");
  if (form) form.addEventListener("submit", async e => {
    e.preventDefault();
    const msg = document.getElementById("formMsg"), btn = form.querySelector("button[type=submit]");
    const say = (text, ok) => { msg.textContent = text; msg.style.display = "block"; msg.style.background = ok ? "#e6f7ec" : "#fdecea"; msg.style.color = ok ? "#14632f" : "#8a1c13"; };
    if (form.action.includes("YOUR_FORM_ID")) { say("Sorry, the form is not connected yet. Please contact us using the details on this page.", false); return; }
    btn.disabled = true;
    try {
      const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (res.ok) { say("Thank you! Your message has been sent. We will reply soon.", true); form.reset(); }
      else say("Sorry, your message could not be sent. Please try again or contact us directly.", false);
    } catch (err) { say("Sorry, there was a network problem. Please try again.", false); }
    btn.disabled = false;
  });
});
