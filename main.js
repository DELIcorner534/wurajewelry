/* Réglages : laisse vide ce que tu n'as pas. */
var WEB3FORMS_KEY = "de891477-61f7-45c0-b1a8-c65c74fc007d";
var WURA = { tiktok: "wura_jewelry", instagram: "wura_jewelry", email: "wurajewelry@gmail.com" };

(function () {
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Liens du pied de page */
  var links = document.getElementById("links");
  function addLink(label, href) { var a = document.createElement("a"); a.textContent = label; a.href = href; a.rel = "noopener"; a.target = "_blank"; links.appendChild(a); }
  if (WURA.tiktok) addLink("TikTok", "https://www.tiktok.com/@" + encodeURIComponent(WURA.tiktok));
  if (WURA.instagram) addLink("Instagram", "https://www.instagram.com/" + encodeURIComponent(WURA.instagram));
  if (WURA.email) addLink("E-mail", "mailto:" + WURA.email);

  /* Inscription par e-mail (Web3Forms), sans quitter la page */
  var form = document.getElementById("waitlist");
  if (form) {
    var msg = document.getElementById("msg");
    var btn = form.querySelector("button[type=submit]");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      msg.className = "msg";
      var prenom = form.prenom.value.trim();
      var email = form.email.value.trim();
      if (!prenom) { msg.className = "msg err"; msg.textContent = "Ajoute ton prénom pour t'inscrire."; return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.className = "msg err"; msg.textContent = "Vérifie ton adresse e-mail."; return; }
      if (form["bot-field"] && form["bot-field"].value) return;
      btn.disabled = true;
      msg.className = "msg"; msg.textContent = "Envoi en cours…";
      var payload = { access_key: WEB3FORMS_KEY, subject: "Nouvelle inscription Wura", from_name: "Site Wura", prenom: prenom, email: email };
      var ctl = ("AbortController" in window) ? new AbortController() : null;
      var to = setTimeout(function () { if (ctl) ctl.abort(); }, 12000);
      fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(payload), signal: ctl ? ctl.signal : undefined })
        .then(function (r) {
          clearTimeout(to);
          return r.json().then(function (d) { if (!r.ok || !d.success) throw new Error("web3forms"); });
        })
        .then(function () {
          msg.className = "msg ok"; msg.textContent = "Merci " + prenom + " ! Tu recevras un e-mail le jour de l'ouverture.";
          form.reset();
        })
        .catch(function () {
          clearTimeout(to);
          var sub = encodeURIComponent("Inscription Wura");
          var txt = encodeURIComponent("Bonjour, je m'appelle " + prenom + " et je voudrais être prévenue de l'ouverture de Wura. Mon e-mail : " + email);
          msg.className = "msg err";
          msg.innerHTML = "L'envoi n'a pas fonctionné. <a href=\"mailto:" + WURA.email + "?subject=" + sub + "&body=" + txt + "\">Clique ici pour envoyer ton inscription par e-mail</a>.";
        })
        .then(function () { btn.disabled = false; });
    });
  }

  /* Compte à rebours : ouverture le 31 janvier 2027, heure de Bruxelles */
  var box = document.getElementById("count");
  if (box) {
    var target = new Date("2027-01-31T00:00:00+01:00").getTime();
    var pad = function (n) { return String(n).padStart(2, "0"); };
    var tick = function () {
      var left = target - Date.now();
      if (left <= 0) { box.className = "count-open"; box.textContent = "Wura est ouvert !"; return false; }
      var s = Math.floor(left / 1000);
      document.getElementById("cd-d").textContent = pad(Math.floor(s / 86400));
      document.getElementById("cd-h").textContent = pad(Math.floor(s % 86400 / 3600));
      document.getElementById("cd-m").textContent = pad(Math.floor(s % 3600 / 60));
      document.getElementById("cd-s").textContent = pad(s % 60);
      return true;
    };
    if (tick()) { var t = setInterval(function () { if (!tick()) clearInterval(t); }, 1000); }
  }

  /* Vidéo de fond : image fixe si l'utilisatrice réduit les animations */
  var hv = document.getElementById("herovid");
  if (hv && reduce) { hv.removeAttribute("autoplay"); hv.pause(); }

  /* Étincelles dans le hero */
  var hero = document.querySelector(".hero");
  if (hero && !reduce) {
    for (var i = 0; i < 16; i++) {
      var sp = document.createElement("i"); sp.className = "spark";
      var size = 8 + Math.random() * 14;
      sp.style.cssText = "left:" + (Math.random() * 96) + "%;top:" + (Math.random() * 94) + "%;width:" + size + "px;height:" + size + "px;animation-delay:" + (Math.random() * 5).toFixed(2) + "s;animation-duration:" + (3 + Math.random() * 3).toFixed(2) + "s";
      hero.appendChild(sp);
    }
  }
})();
