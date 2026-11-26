/* Word of Mouth — directory UI: search, category chips, list/map toggle, placeholder reviews. */
(function () {
  "use strict";

  var LEAFLET = {
    css: {
      href: "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
      integrity: "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
    },
    js: {
      href: "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
      integrity: "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
    }
  };

  var state = {
    query: "",
    category: "all",
    view: "list",
    reviewPlace: null
  };
  var mapObj = null;
  var mapLayer = null;
  var leafletJob = null;
  var markersById = {};

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&#38;")
      .replace(/</g, "&#60;")
      .replace(/>/g, "&#62;")
      .replace(/"/g, "&#34;")
      .replace(/'/g, "&#39;");
  }

  function categoryLabel(id) {
    var found = WOM.CATEGORIES.find(function (c) { return c.id === id; });
    return found ? found.label : id;
  }

  function filteredPlaces() {
    var q = state.query.trim().toLowerCase();
    return WOM.PLACES.filter(function (place) {
      if (state.category !== "all" && place.category !== state.category) return false;
      if (!q) return true;
      var hay = [place.name, place.blurb, place.note, place.address, place.neighborhood, categoryLabel(place.category), place.phone]
        .join(" ")
        .toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function isWide() {
    return window.innerWidth >= 960;
  }

  function preferredView() {
    return isWide() ? "split" : "list";
  }

  function setView(view, opts) {
    if (view === "split" && !isWide()) {
      view = "map";
    }
    state.view = view;
    document.body.classList.remove("view-list", "view-map", "view-split");
    document.body.classList.add("view-" + view);
    var splitBtn = $("#view-split");
    if (splitBtn) splitBtn.hidden = !isWide();
    $$(".view-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-view") === view));
    });
    if (view !== "list") {
      loadLeaflet().then(function (L) {
        drawMap(L);
        if (opts && opts.focusId) {
          var marker = markersById[opts.focusId];
          if (marker) {
            mapObj.setView(marker.getLatLng(), 14);
            marker.openPopup();
          }
        }
      });
      if (!(opts && opts.silent)) {
        var shell = $(".map-shell");
        if (shell && view !== "split") shell.scrollIntoView({ block: "nearest", behavior: "auto" });
      }
    }
  }

  function renderChips() {
    var wrap = $("#chips");
    var html = '<button type="button" class="chip" data-category="all" aria-pressed="' +
      (state.category === "all" ? "true" : "false") + '">All</button>';
    WOM.CATEGORIES.forEach(function (cat) {
      html += '<button type="button" class="chip" data-category="' + escapeHtml(cat.id) + '" aria-pressed="' +
        (state.category === cat.id ? "true" : "false") + '">' + escapeHtml(cat.label) + "</button>";
    });
    wrap.innerHTML = html;
  }

  function cardHtml(place) {
    var verified = place.verified
      ? '<span class="badge verified" title="On this scaffold, Verified is a placeholder. Later it will mean a real visit or ownership check was confirmed.">Verified</span>'
      : "";
    var vouch = place.vouchCount
      ? '<span class="meta">' + escapeHtml(String(place.vouchCount)) + " neighbor vouch" + (place.vouchCount === 1 ? "" : "es") + " (placeholder)</span>"
      : '<span class="meta">No vouches yet (placeholder)</span>';
    return (
      '<article class="card' + (place.verified ? " verified" : "") + '" id="place-' + escapeHtml(place.id) + '">' +
        '<div class="card-top">' +
          "<div>" +
            "<h2>" + escapeHtml(place.name) + "</h2>" +
            '<div class="meta">' + escapeHtml(categoryLabel(place.category)) + " · " + escapeHtml(place.neighborhood) + "</div>" +
          "</div>" +
          '<div class="badges">' +
            '<span class="badge example">Example</span>' +
            verified +
          "</div>" +
        "</div>" +
        '<p class="note">' + escapeHtml(place.blurb) + "</p>" +
        '<div class="meta">' + escapeHtml(place.address) + (place.phone ? " · " + escapeHtml(place.phone) : "") + "</div>" +
        vouch +
        '<div class="card-actions">' +
          '<button type="button" class="ghost" data-map="' + escapeHtml(place.id) + '">Show on map</button>' +
          '<button type="button" class="primary" data-review="' + escapeHtml(place.id) + '">Leave a review</button>' +
        "</div>" +
      "</article>"
    );
  }

  function renderList() {
    var places = filteredPlaces();
    var list = $("#list");
    var count = $("#count");
    count.textContent = places.length === 1
      ? "1 example listing"
      : places.length + " example listings";
    if (!places.length) {
      list.innerHTML = '<p class="empty">No example listings match that search. Try another category or clear the search box.</p>';
      return;
    }
    list.innerHTML = places.map(cardHtml).join("");
    if (mapObj && state.view !== "list") drawMap(window.L);
  }

  function findPlace(id) {
    return WOM.PLACES.find(function (p) { return p.id === id; });
  }

  function loadLeaflet() {
    if (window.L && window.L.map) return Promise.resolve(window.L);
    if (leafletJob) return leafletJob;
    leafletJob = new Promise(function (resolve, reject) {
      var css = document.createElement("link");
      Object.assign(css, { rel: "stylesheet", href: LEAFLET.css.href, integrity: LEAFLET.css.integrity, crossOrigin: "anonymous" });
      document.head.appendChild(css);
      var script = document.createElement("script");
      Object.assign(script, { src: LEAFLET.js.href, integrity: LEAFLET.js.integrity, crossOrigin: "anonymous" });
      script.onload = function () { resolve(window.L); };
      script.onerror = function () { reject(new Error("Leaflet failed to load.")); };
      document.head.appendChild(script);
    });
    return leafletJob;
  }

  function pinIcon(L, place) {
    return L.divIcon({
      className: "",
      html: '<div class="wom-pin' + (place.verified ? " verified" : "") + '"><span></span></div>',
      iconSize: [28, 28],
      iconAnchor: [14, 26],
      popupAnchor: [0, -24]
    });
  }

  function drawMap(L) {
    var city = WOM.CITY;
    if (!mapObj) {
      mapObj = L.map("map", { zoomControl: true, attributionControl: true }).setView([city.lat, city.lng], city.zoom);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        className: "wom-tiles",
        attribution: '&#169; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
      }).addTo(mapObj);
      mapLayer = L.layerGroup().addTo(mapObj);
    }
    mapLayer.clearLayers();
    markersById = {};
    var bounds = [];
    filteredPlaces().forEach(function (place) {
      if (typeof place.lat !== "number" || typeof place.lng !== "number") return;
      var marker = L.marker([place.lat, place.lng], { icon: pinIcon(L, place), title: place.name });
      marker.bindPopup(
        "<strong>" + escapeHtml(place.name) + "</strong><br>" +
        '<span class="badge example">Example</span>' +
        (place.verified ? ' <span class="badge verified">Verified</span>' : "") +
        "<br>" + escapeHtml(place.address) +
        '<br><button type="button" class="primary" data-review="' + escapeHtml(place.id) + '">Leave a review</button>'
      );
      marker.addTo(mapLayer);
      markersById[place.id] = marker;
      bounds.push([place.lat, place.lng]);
    });
    mapObj.invalidateSize();
    if (bounds.length > 1) mapObj.fitBounds(bounds, { padding: [36, 36], maxZoom: 13 });
    else if (bounds.length === 1) mapObj.setView(bounds[0], 13);
    else mapObj.setView([city.lat, city.lng], city.zoom);
  }

  function openReview(place) {
    state.reviewPlace = place;
    var dialog = $("#review-dialog");
    $("#review-place-name").textContent = place.name;
    $("#review-form").reset();
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    $("#review-name").focus();
  }

  function closeReview() {
    var dialog = $("#review-dialog");
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
    state.reviewPlace = null;
  }

  function onSubmitReview(event) {
    event.preventDefault();
    /* Intentionally non-functional: no network call, no storage. */
  }

  function bind() {
    $("#search").addEventListener("input", function (event) {
      state.query = event.target.value;
      renderList();
    });
    $("#chips").addEventListener("click", function (event) {
      var btn = event.target.closest(".chip");
      if (!btn) return;
      state.category = btn.getAttribute("data-category");
      renderChips();
      renderList();
    });
    $("#view-toggle").addEventListener("click", function (event) {
      var btn = event.target.closest(".view-btn");
      if (!btn) return;
      setView(btn.getAttribute("data-view"));
    });
    $("#list").addEventListener("click", function (event) {
      var mapBtn = event.target.closest("[data-map]");
      var reviewBtn = event.target.closest("[data-review]");
      if (mapBtn) {
        var id = mapBtn.getAttribute("data-map");
        var next = isWide() ? "split" : "map";
        setView(next, { focusId: id });
        $("#map").focus({ preventScroll: false });
      }
      if (reviewBtn) {
        var place = findPlace(reviewBtn.getAttribute("data-review"));
        if (place) openReview(place);
      }
    });
    document.addEventListener("click", function (event) {
      var reviewBtn = event.target.closest(".leaflet-popup-content [data-review]");
      if (!reviewBtn) return;
      var place = findPlace(reviewBtn.getAttribute("data-review"));
      if (place) openReview(place);
    });
    $("#review-close").addEventListener("click", closeReview);
    $("#review-cancel").addEventListener("click", closeReview);
    $("#review-form").addEventListener("submit", onSubmitReview);
    $("#review-dialog").addEventListener("cancel", function (event) {
      event.preventDefault();
      closeReview();
    });
    window.addEventListener("resize", function () {
      if (state.view === "split" && !isWide()) setView("map");
      else if (isWide() && $("#view-split")) $("#view-split").hidden = false;
      if (mapObj) mapObj.invalidateSize();
    });
  }

  function registerWorker() {
    if (!("serviceWorker" in navigator)) return;
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function () {
        /* Offline cache is optional on this scaffold. */
      });
    });
  }

  function init() {
    if (!window.WOM || !WOM.PLACES) return;
    state.view = preferredView();
    renderChips();
    renderList();
    setView(state.view, { silent: true });
    bind();
    registerWorker();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
