// Turns each theme's stack of projects into tabs. Without JavaScript every project simply shows in a list.
(function () {
  document.querySelectorAll("[data-tabs]").forEach(function (box, i) {
    var projs = Array.prototype.slice.call(box.querySelectorAll(".proj"));
    if (projs.length < 2) return;
    var bar = document.createElement("div");
    bar.className = "tabs";
    bar.setAttribute("role", "tablist");
    function pick(n) {
      projs.forEach(function (p, j) {
        p.hidden = j !== n;
        bar.children[j].setAttribute("aria-selected", String(j === n));
        bar.children[j].tabIndex = j === n ? 0 : -1;
      });
    }
    projs.forEach(function (p, j) {
      var id = "project-" + i + "-" + j;
      var t = document.createElement("button");
      t.type = "button";
      t.setAttribute("role", "tab");
      t.setAttribute("aria-controls", id);
      t.textContent = p.getAttribute("data-tab");
      p.id = id;
      p.setAttribute("role", "tabpanel");
      t.addEventListener("click", function () { pick(j); });
      t.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        var n = (j + (e.key === "ArrowRight" ? 1 : projs.length - 1)) % projs.length;
        pick(n);
        bar.children[n].focus();
      });
      bar.appendChild(t);
    });
    box.insertBefore(bar, box.firstChild);
    box.classList.add("tabbed");
    pick(0);
  });
})();
