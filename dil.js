// Shows one language at a time. Order: address (#tr, #en), last choice, browser language.
(function () {
  var kok = document.documentElement, BASLIK = { "Privacy Policy": "Gizlilik Politikası", "Delete Account": "Hesap Silme", "Delete Account & Data": "Hesap ve Veri Silme" };
  function sakla(d) { try { localStorage.setItem("dil", d); } catch (e) { } }
  function sakli() { try { return localStorage.getItem("dil"); } catch (e) { return null; } }
  function adresteki() { var h = location.hash.slice(1); return h === "tr" || h === "en" ? h : null; }
  var asil = document.title;
  function goster(d) {
    kok.lang = d; kok.setAttribute("data-dil", d);
    document.title = asil.split(" — ").map(function (p) { return d === "tr" && BASLIK[p] || p; }).join(" — ");
    document.querySelectorAll(".dil a").forEach(function (a) {
      var h = a.getAttribute("href");
      if (h === "#en" || h === "#tr") { var secili = h === "#" + d; a.classList.toggle("ikincil", !secili); if (secili) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); }
      else { var y = a.getAttribute("data-en") || a.textContent; a.setAttribute("data-en", y); a.textContent = d === "tr" && BASLIK[y] || y; }
    });
  }
  function temizle() { history.replaceState(null, "", location.pathname + location.search); }   // keeps the browser from jumping past the header
  var istenen = adresteki(); if (istenen) { sakla(istenen); temizle(); }
  var dil = istenen || sakli() || ((navigator.language || "").toLowerCase().indexOf("tr") === 0 ? "tr" : "en");
  kok.setAttribute("data-dil", dil);
  document.addEventListener("DOMContentLoaded", function () {
    goster(dil);
    document.querySelectorAll('.dil a[href="#en"], .dil a[href="#tr"]').forEach(function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); var d = a.getAttribute("href").slice(1); sakla(d); goster(d); window.scrollTo(0, 0); });
    });
  });
  window.addEventListener("hashchange", function () { var d = adresteki(); if (d) { sakla(d); goster(d); temizle(); window.scrollTo(0, 0); } });
})();
