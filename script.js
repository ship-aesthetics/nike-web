document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-button");
  const navLinks = document.querySelector("[data-nav-links]");
  const cartCount = document.querySelector("[data-cart-count]");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.querySelectorAll("[data-size-grid] button").forEach((button) => {
    button.addEventListener("click", () => {
      const grid = button.closest("[data-size-grid]");
      grid.querySelectorAll("button").forEach((item) => item.classList.remove("selected"));
      button.classList.add("selected");
    });
  });

  document.querySelectorAll("[data-quantity]").forEach((button) => {
    button.addEventListener("click", () => {
      const quantity = button.parentElement.querySelector("span");
      const direction = button.dataset.quantity;
      let value = Number.parseInt(quantity.textContent, 10);

      if (direction === "increase") value += 1;
      if (direction === "decrease" && value > 1) value -= 1;

      quantity.textContent = value;
    });
  });

  document.querySelector("[data-add-to-cart]")?.addEventListener("click", () => {
    const current = Number.parseInt(cartCount.textContent, 10);
    cartCount.textContent = current + 1;
    window.location.href = "cart.html";
  });

  document.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", () => {
      window.location.href = "product-detail.html";
    });
  });

  document.querySelector("[data-search-button]")?.addEventListener("click", () => {
    document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
  });

  document.querySelectorAll(".filters button").forEach((button) => {
    button.addEventListener("click", () => {
      button.parentElement.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
    });
  });

  const sections = [...document.querySelectorAll("main section[id]")];
  const navItems = [...document.querySelectorAll(".nav-links a")];

  const syncActiveLink = () => {
    const offset = window.scrollY + 120;
    const activeSection = sections
      .filter((section) => section.offsetTop <= offset)
      .at(-1);

    navItems.forEach((link) => {
      link.classList.toggle("is-active", activeSection && link.hash === `#${activeSection.id}`);
    });
  };

  syncActiveLink();
  window.addEventListener("scroll", syncActiveLink, { passive: true });
});
