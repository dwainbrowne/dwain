// /free: the "Download free guide" forms. One form per guide card.
// Name + email go to POST /api/free-guide (validated again on the server);
// the answer carries the download links, shown on screen right away.
// Nothing is emailed. The button stays disabled while a request is in flight,
// so a double click sends one request; the server also treats a repeat
// (same email, same guide) as the same request.
(function () {
  "use strict";
  var EMAIL_RE = /^[^\s@<>",;:()[\]\\]+@[^\s@<>",;:()[\]\\]+\.[A-Za-z]{2,}$/;
  var NETWORK = "We couldn't reach the server, so nothing was saved. Check your connection and try again.";

  function field(form, name) { return form.querySelector('[name="' + name + '"]'); }
  function setError(form, name, msg) {
    var input = field(form, name), err = form.querySelector("#" + input.id + "-err");
    if (msg) {
      err.textContent = msg; err.hidden = false; input.setAttribute("aria-invalid", "true");
    } else {
      err.textContent = ""; err.hidden = true; input.removeAttribute("aria-invalid");
    }
  }
  function localErrors(form) {
    var errors = {}, name = field(form, "name").value.trim(), email = field(form, "email").value.trim();
    if (name.length < 2 || name.length > 80) errors.name = "Please add your name (2 to 80 characters).";
    if (!EMAIL_RE.test(email) || email.length > 254) errors.email = "Please add a valid email address.";
    return errors;
  }
  function showErrors(form, errors) {
    ["name", "email"].forEach(function (k) { setError(form, k, errors[k] || ""); });
    var first = ["name", "email"].filter(function (k) { return errors[k]; })[0];
    if (first) field(form, first).focus();
  }
  function status(form, msg) {
    var el = form.querySelector(".dm-guide-status");
    el.textContent = msg || ""; el.hidden = !msg;
  }
  function done(card, form, data) {
    var box = card.querySelector(".dm-guide-done"), d = data.download;
    box.querySelector(".dm-guide-pdf").href = d.pdf;
    box.querySelector(".dm-guide-html").href = d.html;
    box.querySelector(".dm-guide-done-dup").hidden = !data.duplicate;
    var extras = box.querySelector(".dm-guide-extras");
    extras.innerHTML = "";
    (d.extras || []).forEach(function (x) {
      var li = document.createElement("li"), a = document.createElement("a");
      a.href = x.href; a.textContent = "Download the " + x.label; a.setAttribute("download", "");
      li.appendChild(a); extras.appendChild(li);
    });
    extras.hidden = !(d.extras && d.extras.length);
    form.hidden = true;
    card.querySelector(".dm-guide-open").hidden = true;
    box.hidden = false;
    box.focus();
  }

  [].forEach.call(document.querySelectorAll(".dm-guide"), function (card) {
    var open = card.querySelector(".dm-guide-open"), form = card.querySelector(".dm-guide-form");
    var submit = form.querySelector(".dm-guide-submit"), started = 0, busy = false;

    open.addEventListener("click", function () {
      var show = form.hidden;
      form.hidden = !show;
      open.setAttribute("aria-expanded", show ? "true" : "false");
      if (show) { started = Date.now(); field(form, "name").focus(); }
    });

    ["name", "email"].forEach(function (k) {
      field(form, k).addEventListener("input", function () {
        if (field(form, k).getAttribute("aria-invalid")) setError(form, k, localErrors(form)[k] || "");
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (busy) return;
      status(form, "");
      var errors = localErrors(form);
      if (errors.name || errors.email) { showErrors(form, errors); return; }
      showErrors(form, {});
      busy = true; submit.disabled = true; submit.textContent = "Getting your guide...";
      var body = {
        guide: field(form, "guide").value,
        name: field(form, "name").value.trim(),
        email: field(form, "email").value.trim(),
        website: field(form, "website").value,
        started: started,
        page: location.pathname
      };
      fetch("/api/free-guide", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
        .then(function (res) {
          return res.json().catch(function () { return { ok: false }; }).then(function (data) { return { res: res, data: data }; });
        })
        .then(function (r) {
          if (r.res.ok && r.data && r.data.ok && r.data.download) { done(card, form, r.data); return; }
          if (r.data && r.data.errors) showErrors(form, r.data.errors);
          status(form, (r.data && r.data.message) || "That didn't work, and nothing was saved. Please try again in a few minutes.");
        })
        .catch(function () { status(form, NETWORK); })
        .then(function () { busy = false; submit.disabled = false; submit.textContent = "Get the guide"; });
    });
  });

  // A link straight to a guide (/free#first-sale) opens its form.
  var hash = location.hash.slice(1), target = hash && document.getElementById(hash);
  if (target && target.classList.contains("dm-guide")) target.querySelector(".dm-guide-open").click();
})();
