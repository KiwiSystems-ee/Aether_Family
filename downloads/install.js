const installerId = document.body.dataset.installer;
const installer = window.AETHER_INSTALLERS[installerId];
const filename = document.querySelector("[data-installer-filename]");
const downloadLink = document.querySelector("[data-download-link]");
const downloadStatus = document.querySelector("[data-download-status]");

if (installer) {
  filename.textContent = installer.filename;
  downloadLink.setAttribute("download", installer.filename);

  if (typeof installer.url === "string" && installer.url.trim()) {
    const url = installer.url.trim();
    const parsedUrl = new URL(url, window.location.href);
    const isSiteRelative = parsedUrl.origin === window.location.origin;

    if (parsedUrl.protocol === "https:" || isSiteRelative) {
      downloadLink.href = url;
      downloadLink.setAttribute("aria-disabled", "false");
      downloadLink.removeAttribute("tabindex");
      downloadStatus.textContent = "The installer download is ready.";
    } else {
      downloadStatus.textContent = "Downloads must use HTTPS or a site-relative path.";
    }
  }
}

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  }
});
