// Adds a "Print or save as PDF" button on the CV page. The page works without it.
(function () {
  var slot = document.getElementById("cv-actions");
  if (!slot || typeof window.print !== "function") return;
  var button = document.createElement("button");
  button.type = "button";
  button.className = "btn btn-line";
  button.textContent = "Print or save as PDF";
  button.addEventListener("click", function () { window.print(); });
  slot.appendChild(button);
})();
