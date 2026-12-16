
document.addEventListener("DOMContentLoaded", () => {

  
  if (window.lucide) {
    window.lucide.createIcons();
  }

  const navItems = document.querySelectorAll(".nav-item");
  const panels = document.querySelectorAll(".tab-panel");

  const title = document.getElementById("section-title");

  // عنوان بخش‌ها
  const titles = {
    about: "درباره من",
    resume: "رزومه",
    portfolio: "نمونه‌کار",
    cooperation: "همکاری",
    contact: "تماس با من"
  };

  
  function activateTab(tabName) {

    
    navItems.forEach((item) => {

      const isActive = item.dataset.tab === tabName;

      item.classList.toggle("active", isActive);

      item.setAttribute(
        "aria-current",
        isActive ? "page" : "false"
      );

    });

    
    panels.forEach((panel) => {

      panel.classList.toggle(
        "active",
        panel.id === tabName
      );

    });

  
    title.textContent = titles[tabName] || "درباره من";

  }

  
  navItems.forEach((item) => {

    item.addEventListener("click", () => {

      activateTab(item.dataset.tab);

    });

  });

 
  activateTab("about");

});
