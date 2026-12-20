(function () {
  var gate = document.querySelector("[data-consent-gate]");
  if (!gate) return;

  var boxes = Array.prototype.slice.call(gate.querySelectorAll('input[type="checkbox"]'));
  var dlBtn = gate.querySelector("[data-download-btn]");
  var statusEl = gate.querySelector("[data-gate-status]");

  function updateGate() {
    var done = 0;
    boxes.forEach(function (cb) {
      var col = cb.closest(".consent-col");
      if (cb.checked) {
        done++;
        if (col) col.classList.add("checked");
      } else if (col) {
        col.classList.remove("checked");
      }
    });
    var ready = done === boxes.length && boxes.length === 3;
    if (dlBtn) {
      if (ready) {
        dlBtn.removeAttribute("aria-disabled");
        dlBtn.classList.remove("disabled");
      } else {
        dlBtn.setAttribute("aria-disabled", "true");
        dlBtn.classList.add("disabled");
      }
    }
    if (statusEl) {
      if (ready) {
        statusEl.textContent = "All 3 agreements accepted — download unlocked.";
        statusEl.classList.add("ready");
      } else {
        statusEl.textContent = "Tick all 3 boxes (" + done + "/3) to unlock download.";
        statusEl.classList.remove("ready");
      }
    }
  }

  boxes.forEach(function (cb) {
    cb.addEventListener("change", updateGate);
  });

  if (dlBtn) {
    dlBtn.addEventListener("click", function (ev) {
      if (dlBtn.getAttribute("aria-disabled") === "true") {
        ev.preventDefault();
        statusEl.textContent = "Please tick Privacy, Terms & License before downloading.";
      }
    });
  }

  updateGate();
})();
