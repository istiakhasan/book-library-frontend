window.addEventListener("load", () => {
  const navbar = document.getElementById("sidebar");
  const sidebarBody = document.getElementById("sidebar_body");
  const toggleSidebar = document.getElementById("toggle_sidebar");

  if (!navbar || !toggleSidebar) return;

  // Toggle sidebar on button click
  toggleSidebar.addEventListener("click", () => {
    navbar.classList.toggle("show");
  });

  // Resize handler
  const handleResize = () => {
    if (window.innerWidth < 900) {
      navbar.classList.remove("show");
      navbar.classList.add("hide");
    } else {
      navbar.classList.remove("show");
      navbar.classList.remove("hide");
    }
  };

  // Run resize logic initially and on resize
  handleResize();
  window.addEventListener("resize", handleResize);
});
