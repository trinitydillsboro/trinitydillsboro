/* Opens a reader's note in a small popup beside the words it explains.
   In the page, the words are <a class="ref" href="#note-6" id="ref-6"> and the note is <li id="note-6"> in the list at the end.
   Without this script the same links simply jump down to the list and back. */
(function () {
  var wrap = document.querySelector("main > .wrap");
  var refs = document.querySelectorAll("a.ref");
  if (!wrap || !refs.length) return;

  var pop = document.createElement("div");
  pop.className = "pop";
  pop.hidden = true;
  pop.tabIndex = -1;
  pop.setAttribute("role", "dialog");
  pop.setAttribute("aria-label", "Note");
  var text = document.createElement("div");
  var button = document.createElement("button");
  button.type = "button";
  button.className = "pop-close";
  button.setAttribute("aria-label", "Close the note");
  button.textContent = "\u00d7";
  pop.append(text, button);
  wrap.append(pop);

  var phone = window.matchMedia("(max-width: 40rem)");
  var open = null;

  Array.prototype.forEach.call(refs, function (ref) {
    ref.setAttribute("role", "button");
    ref.setAttribute("aria-expanded", "false");
  });
  var how = document.querySelector(".how");
  if (how) how.hidden = false;

  function place(ref) {
    pop.style.left = pop.style.top = "";
    var rects = ref.getClientRects();
    var first = rects[0];
    var last = rects[rects.length - 1];
    if (phone.matches) {
      // Keep the tapped words in sight above the note.
      var hidden = last.bottom + 16 - pop.getBoundingClientRect().top;
      if (hidden > 0) window.scrollBy(0, hidden);
      return;
    }
    var box = wrap.getBoundingClientRect();
    var top = last.bottom + 8;
    if (top + pop.offsetHeight > window.innerHeight && first.top - 8 - pop.offsetHeight > 80) {
      top = first.top - 8 - pop.offsetHeight;
    }
    pop.style.left = Math.max(16, Math.min(last.left - box.left, box.width - pop.offsetWidth - 16)) + "px";
    pop.style.top = top - box.top + "px";
    // A long note may fit neither above nor below: move the page up, keeping the words in sight.
    var over = top + pop.offsetHeight + 12 - window.innerHeight;
    if (over > 0) window.scrollBy(0, Math.max(0, Math.min(over, first.top - 90)));
  }

  function close(returnFocus) {
    if (!open) return;
    var ref = open;
    open = null;
    ref.setAttribute("aria-expanded", "false");
    pop.hidden = true;
    if (returnFocus) ref.focus({ preventScroll: true });
  }

  function show(ref) {
    var again = open === ref;
    close(again);
    if (again) return;
    var note = document.getElementById(ref.getAttribute("href").slice(1));
    if (!note) return;
    var copy = note.cloneNode(true);
    var back = copy.querySelector(".back");
    if (back) back.remove();
    text.replaceChildren.apply(text, Array.prototype.slice.call(copy.childNodes));
    pop.hidden = false;
    pop.scrollTop = 0;
    open = ref;
    ref.setAttribute("aria-expanded", "true");
    place(ref);
    pop.focus({ preventScroll: true });
  }

  document.addEventListener("click", function (e) {
    var ref = e.target.closest("a.ref");
    if (ref) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      show(ref);
    } else if (e.target.closest(".pop-close")) {
      close(true);
    } else if (!e.target.closest(".pop")) {
      close(false);
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close(true);
    var ref = e.key === " " && e.target.closest("a.ref");
    if (ref) {
      e.preventDefault();
      show(ref);
    }
  });
  window.addEventListener("resize", function () { if (open) place(open); });
})();

/* Adds the psalms before and after this one to the links at the end of the page. They come from the list in index.html. */
(function () {
  var nav = document.querySelector(".more-psalms");
  if (!nav || !window.fetch || !window.DOMParser) return;
  var here = location.pathname.split("/").pop().replace(/\.html$/, "");
  fetch("./").then(function (response) {
    if (!response.ok) throw new Error(response.status);
    return response.text();
  }).then(function (text) {
    var list = new DOMParser().parseFromString(text, "text/html").querySelectorAll(".psalm-list a");
    var files = Array.prototype.map.call(list, function (a) { return a.getAttribute("href"); });
    var at = files.indexOf(here + ".html");
    if (at < 0) return;
    function link(i, words) {
      var a = document.createElement("a");
      a.href = files[i];
      a.textContent = words.replace("#", list[i].querySelector(".psalm-number").textContent);
      return a;
    }
    if (at > 0) nav.insertBefore(link(at - 1, "\u2190 #"), nav.firstChild);
    if (at < files.length - 1) nav.appendChild(link(at + 1, "# \u2192"));
  }).catch(function () {});
})();
