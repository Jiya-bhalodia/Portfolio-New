// Animate skill bars
$(document).ready(function () {
  $(".bar").each(function () {
    let width = $(this).data("width");
    $(this).find("::after");
    $(this).css("--width", width);
    $(this).find(":after");
  });

  $(".bar").each(function () {
    let w = $(this).data("width");
    $(this).find("::after");
    $(this).children().css("width", w);
  });
});

// Simple animation fix
window.addEventListener("scroll", () => {
  document.querySelectorAll(".bar").forEach(bar => {
    let rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      bar.querySelector("::after");
      bar.style.setProperty("--fill", bar.dataset.width);
      bar.style.position = "relative";
      bar.innerHTML = `<div style="height:100%;background:#3b82f6;width:${bar.dataset.width};transition:1s;"></div>`;
    }
  });
});

// Contact form (AJAX simulation)
$("#contactForm").submit(function (e) {
  e.preventDefault();

  $("#responseMsg").text("Sending...");

  setTimeout(() => {
    $("#responseMsg").text("Message sent successfully 🚀");
  }, 1000);
});