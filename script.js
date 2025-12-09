document.addEventListener("DOMContentLoaded", () => {
    const loader = document.getElementById("loader");
  
    if (!loader) return; // failsafe, no crash
  
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loader.classList.add("is-visible");
          observer.unobserve(loader);
        }
      },
      {
        threshold: 0.25,
      }
    );
  
    observer.observe(loader);
  });
  