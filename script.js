
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function closeMenu() {
  mainNav.classList.remove("open");
  menuToggle.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");

  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

  document.body.classList.toggle("menu-open", isOpen);
});

// CLOSE MENU WHEN A LINK IS CLICKED

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", closeMenu);
});

// CLOSE MENU WITH ESCAPE KEY

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

// CLOSE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", event => {
  if (
    mainNav.classList.contains("open") &&
    !mainNav.contains(event.target) &&
    !menuToggle.contains(event.target)
  ) {
    closeMenu();
  }
});

// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!contactForm.reportValidity()) {
    return;
  }

  const getValue = id =>
    document.getElementById(id).value.trim();

  const firstName = getValue("fn");
  const lastName = getValue("ln");
  const email = getValue("em");
  const message = getValue("ms");

  const subject =
    `Portfolio message from ${firstName} ${lastName}`;

  const body =
    `${message}\n\n` +
    `Reply to: ${email}\n` +
    `Name: ${firstName} ${lastName}`;

  const mailtoLink =
    `mailto:ypavankumar393@gmail.com` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  window.location.href = mailtoLink;
});
