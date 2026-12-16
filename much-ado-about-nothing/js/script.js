
document.addEventListener("DOMContentLoaded", () => {
  // Simple accessible gallery lightbox
  const images = document.querySelectorAll(".gallery-item img");
  images.forEach((img) => {
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", "Open image: " + (img.alt || "gallery image"));
    const open = () => {
      const overlay = document.createElement("div");
      overlay.className = "lightbox";
      overlay.innerHTML = '<button class="lightbox-close" aria-label="Close image">×</button><img alt="">';
      overlay.querySelector("img").src = img.src;
      overlay.querySelector("img").alt = img.alt;
      document.body.appendChild(overlay);
      overlay.addEventListener("click", e => { if(e.target === overlay || e.target.classList.contains("lightbox-close")) overlay.remove(); });
      document.addEventListener("keydown", function esc(e){ if(e.key==="Escape"){overlay.remove();document.removeEventListener("keydown",esc);} });
    };
    img.addEventListener("click", open);
    img.addEventListener("keydown", e => { if(e.key==="Enter" || e.key===" "){e.preventDefault();open();} });
  });
});
