document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("fade");

  // Efek transisi saat berpindah halaman
  const links = document.querySelectorAll("a");
  links.forEach(link => {
    if (link.getAttribute("href") && !link.getAttribute("href").startsWith("#")) {
      link.addEventListener("click", e => {
        e.preventDefault();
        const href = link.getAttribute("href");
        document.body.classList.remove("fade");
        setTimeout(() => {
          window.location.href = href;
        }, 400);
      });
    }
  });
});