/* ==========================================================================
   Solar System Explorer for Kids — Vanilla JavaScript
   No frameworks, no build tools, no external dependencies.
   Equal Credits: CMR School, Kundapally & Powered by Oroindia.com
   ========================================================================== */

(function () {
  "use strict";

  var CELESTIAL_BODIES = [
    {
      id: "mercury",
      name: "Mercury",
      category: "rocky",
      categoryLabel: "Rocky Inner",
      order: 1,
      distanceKm: 57.9,
      distanceLabel: "57.9 million km",
      diameterKm: 4879,
      scalePx: 14,
      dayLength: "58.6 Earth days",
      dayHours: 1407.6,
      yearLength: "88 Earth days",
      moons: 0,
      tempC: "-180°C to 430°C",
      gravityRatio: 0.378,
      atmosphere: "Very thin traces of oxygen, sodium, and helium",
      summary: "The smallest planet and the fastest runner around the Sun.",
      funFact: "Because Mercury has almost no air to trap heat, its sunny side can get hotter than an oven while its night side freezes colder than Antarctica.",
      globeCss: "radial-gradient(circle at 32% 30%, #CFCAC2 0%, #8F8A81 55%, #514D47 100%)"
    },
    {
      id: "venus",
      name: "Venus",
      category: "rocky",
      categoryLabel: "Rocky Inner",
      order: 2,
      distanceKm: 108.2,
      distanceLabel: "108.2 million km",
      diameterKm: 12104,
      scalePx: 26,
      dayLength: "243 Earth days",
      dayHours: 5832.5,
      yearLength: "225 Earth days",
      moons: 0,
      tempC: "465°C average",
      gravityRatio: 0.907,
      atmosphere: "Thick carbon dioxide clouds",
      summary: "Our bright evening neighbor wrapped in golden clouds.",
      funFact: "Venus spins backwards compared to most planets, so the Sun rises in the west and sets in the east—and one Venus day lasts longer than a Venus year!",
      globeCss: "linear-gradient(160deg, #F0DCB1 0%, #CCA668 48%, #9B743B 100%)"
    },
    {
      id: "earth",
      name: "Earth",
      category: "rocky",
      categoryLabel: "Rocky Inner",
      order: 3,
      distanceKm: 149.6,
      distanceLabel: "149.6 million km",
      diameterKm: 12742,
      scalePx: 28,
      dayLength: "24 hours",
      dayHours: 24,
      yearLength: "365.25 days",
      moons: 1,
      tempC: "15°C average",
      gravityRatio: 1.0,
      atmosphere: "Nitrogen (78%), oxygen (21%), and gentle clouds",
      summary: "Our home world with liquid oceans, fresh air, and living things.",
      funFact: "Earth orbits the Sun at about 107,000 kilometers every hour, yet our steady gravity keeps oceans, trees, and classrooms comfortably grounded.",
      globeCss: "radial-gradient(circle at 35% 32%, #7CC2F2 0%, #2468A3 56%, #13395E 100%)"
    },
    {
      id: "mars",
      name: "Mars",
      category: "rocky",
      categoryLabel: "Rocky Inner",
      order: 4,
      distanceKm: 227.9,
      distanceLabel: "227.9 million km",
      diameterKm: 6779,
      scalePx: 18,
      dayLength: "24.6 hours",
      dayHours: 24.6,
      yearLength: "687 Earth days",
      moons: 2,
      tempC: "-65°C average",
      gravityRatio: 0.377,
      atmosphere: "Thin carbon dioxide sky with dusty winds",
      summary: "The rusty Red Planet home to giant volcanoes and canyons.",
      funFact: "Olympus Mons on Mars is the tallest volcano in the Solar System—nearly three times taller than Mount Everest.",
      globeCss: "radial-gradient(circle at 34% 32%, #E58C65 0%, #B3512E 58%, #6D2B17 100%)"
    },
    {
      id: "jupiter",
      name: "Jupiter",
      category: "gas",
      categoryLabel: "Gas Giant",
      order: 5,
      distanceKm: 778.5,
      distanceLabel: "778.5 million km",
      diameterKm: 139820,
      scalePx: 92,
      dayLength: "9.9 hours",
      dayHours: 9.9,
      yearLength: "11.9 Earth years",
      moons: 95,
      tempC: "-110°C cloud tops",
      gravityRatio: 2.364,
      atmosphere: "Deep swirling hydrogen and helium",
      summary: "The largest planet—big enough to fit over 1,300 Earths inside.",
      funFact: "Even though Jupiter is gigantic, it spins faster than any other planet. A full day there lasts less than 10 hours!",
      globeCss: "repeating-linear-gradient(180deg, #E2CCB0 0px, #B87747 5px, #EAD9BF 9px, #985D37 14px, #D5B18C 18px)"
    },
    {
      id: "saturn",
      name: "Saturn",
      category: "gas",
      categoryLabel: "Gas Giant",
      order: 6,
      distanceKm: 1434,
      distanceLabel: "1.43 billion km",
      diameterKm: 116460,
      scalePx: 76,
      dayLength: "10.7 hours",
      dayHours: 10.7,
      yearLength: "29.4 Earth years",
      moons: 146,
      tempC: "-140°C cloud tops",
      gravityRatio: 0.916,
      atmosphere: "Pale golden hydrogen and helium bands",
      summary: "Famous for its wide shimmering rings of ice and rock.",
      funFact: "Saturn's rings stretch wider than the distance between Earth and the Moon, yet in many places they are thinner than a school building.",
      globeCss: "linear-gradient(180deg, #EFE0B8 0%, #D2B882 32%, #B6955A 65%, #E0CBA0 100%)"
    },
    {
      id: "uranus",
      name: "Uranus",
      category: "ice",
      categoryLabel: "Ice Giant",
      order: 7,
      distanceKm: 2871,
      distanceLabel: "2.87 billion km",
      diameterKm: 50724,
      scalePx: 46,
      dayLength: "17.2 hours",
      dayHours: 17.2,
      yearLength: "84 Earth years",
      moons: 28,
      tempC: "-195°C cloud tops",
      gravityRatio: 0.889,
      atmosphere: "Hydrogen, helium, and blue-green methane haze",
      summary: "A serene cyan world that rolls around the Sun on its side.",
      funFact: "Scientists believe a giant ancient bump tilted Uranus sideways, so each pole gets 42 straight years of sunlight followed by 42 years of night.",
      globeCss: "radial-gradient(circle at 32% 30%, #D3F1F5 0%, #89C8D2 56%, #4E8E9B 100%)"
    },
    {
      id: "neptune",
      name: "Neptune",
      category: "ice",
      categoryLabel: "Ice Giant",
      order: 8,
      distanceKm: 4495,
      distanceLabel: "4.50 billion km",
      diameterKm: 49244,
      scalePx: 44,
      dayLength: "16.1 hours",
      dayHours: 16.1,
      yearLength: "165 Earth years",
      moons: 16,
      tempC: "-200°C cloud tops",
      gravityRatio: 1.125,
      atmosphere: "Deep blue hydrogen, helium, and icy storms",
      summary: "The farthest major planet with the fastest winds in space.",
      funFact: "Neptune was the first planet discovered using mathematics before anyone spotted it through a telescope.",
      globeCss: "radial-gradient(circle at 32% 30%, #7BA7F7 0%, #3062C2 55%, #16306E 100%)"
    }
  ];

  var BONUS_BODIES = [
    {
      id: "moon",
      name: "The Moon",
      category: "moon",
      categoryLabel: "Earth's Natural Satellite",
      gravityRatio: 0.165,
      note: "Earth's closest neighbor in space",
      globeCss: "radial-gradient(circle at 34% 30%, #E0E3E8 0%, #A1A8B2 58%, #636A73 100%)"
    },
    {
      id: "pluto",
      name: "Pluto",
      category: "dwarf",
      categoryLabel: "Dwarf Planet",
      gravityRatio: 0.063,
      note: "Icy world in the distant Kuiper Belt",
      globeCss: "radial-gradient(circle at 36% 32%, #DFCBB9 0%, #A88D79 58%, #6F594A 100%)"
    }
  ];

  var SUN_INFO = {
    id: "sun",
    name: "The Sun",
    stats: "Star · 1.39 million km wide · 99.86% of Solar System mass",
    href: "planets.html"
  };

  var FUN_FACTS = [
    "Sunlight takes about 8 minutes and 20 seconds to travel from the Sun to Earth.",
    "You could fit roughly 1,300 Earths inside giant Jupiter—and over 1 million Earths inside the Sun!",
    "One full day on Venus lasts longer than an entire year on Venus.",
    "Saturn is so light for its size that if you had a bathtub big enough, it would float on water.",
    "Footprints left on the Moon stay there for millions of years because there is no wind to blow them away.",
    "Uranus rolls around the Sun tipped nearly sideways at a 98-degree angle."
  ];

  var QUIZ_QUESTIONS = [
    {
      question: "Which planet spins fastest, giving it the shortest day of less than 10 hours?",
      options: ["Mercury", "Jupiter", "Earth", "Mars"],
      answer: 1,
      explain: "Jupiter completes one full spin in just 9.9 hours despite being the largest planet."
    },
    {
      question: "On which planet would you weigh almost the same as you do on Earth?",
      options: ["Mercury", "Jupiter", "Venus", "Neptune"],
      answer: 2,
      explain: "Venus has 0.907 times Earth's gravity, so a 30 kg kid weighs about 27.2 kg there."
    },
    {
      question: "Which planet rolls around the Sun tilted on its side?",
      options: ["Saturn", "Uranus", "Mars", "Venus"],
      answer: 1,
      explain: "Uranus has a dramatic tilt of about 98 degrees, so it looks like it rolls along its orbit."
    },
    {
      question: "What stays the same whether you stand on Earth, Mars, or the Moon?",
      options: ["Your weight", "Your jump height", "Your mass", "The length of a year"],
      answer: 2,
      explain: "Your mass (how much matter you are made of) stays constant. Only weight changes with gravity."
    },
    {
      question: "Which planet is the hottest in our Solar System because of its thick clouds?",
      options: ["Mercury", "Venus", "Mars", "Jupiter"],
      answer: 1,
      explain: "Venus traps heat beneath thick carbon dioxide clouds, averaging about 465°C."
    }
  ];

  /* ------------------------------------------------------------------------
     Shared: Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    var btn = document.querySelector("[data-menu-toggle]");
    var panel = document.querySelector("[data-mobile-nav]");
    if (!btn || !panel) return;

    btn.addEventListener("click", function () {
      var open = panel.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "Close" : "Menu";
    });
  }

  /* ------------------------------------------------------------------------
     Home Page: Rotating Did You Know Fact + Interactive Orrery Controls
     ------------------------------------------------------------------------ */
  function initHomePage() {
    var factText = document.querySelector("[data-fact-text]");
    var factBtn = document.querySelector("[data-next-fact]");
    if (factText && factBtn) {
      var factIdx = 0;
      factBtn.addEventListener("click", function () {
        factIdx = (factIdx + 1) % FUN_FACTS.length;
        factText.textContent = FUN_FACTS[factIdx];
      });
    }

    var orreryCard = document.querySelector("[data-orrery]");
    if (!orreryCard) return;

    var pauseBtn = orreryCard.querySelector("[data-orrery-pause]");
    var labelsBtn = orreryCard.querySelector("[data-orrery-labels]");
    var speedBtns = orreryCard.querySelectorAll("[data-orrery-speed]");
    var planetBtns = orreryCard.querySelectorAll("[data-select-body]");
    var rings = orreryCard.querySelectorAll("[data-ring-id]");
    var readoutName = orreryCard.querySelector("[data-readout-name]");
    var readoutStats = orreryCard.querySelector("[data-readout-stats]");
    var readoutLink = orreryCard.querySelector("[data-readout-link]");

    // Respect user reduced-motion preference on initial load
    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced && pauseBtn) {
      orreryCard.classList.add("is-paused");
      pauseBtn.setAttribute("aria-pressed", "true");
      pauseBtn.textContent = "Play";
    }

    if (pauseBtn) {
      pauseBtn.addEventListener("click", function () {
        var paused = orreryCard.classList.toggle("is-paused");
        pauseBtn.setAttribute("aria-pressed", String(paused));
        pauseBtn.textContent = paused ? "Play" : "Pause";
      });
    }

    if (labelsBtn) {
      labelsBtn.addEventListener("click", function () {
        var shown = orreryCard.classList.toggle("show-labels");
        labelsBtn.setAttribute("aria-pressed", String(shown));
        labelsBtn.classList.toggle("is-active", shown);
        labelsBtn.textContent = shown ? "Hide Labels" : "Show Labels";
      });
    }

    speedBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var speed = btn.getAttribute("data-orrery-speed") || "1";
        orreryCard.style.setProperty("--orbit-speed", speed);
        speedBtns.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
      });
    });

    function selectBody(id) {
      planetBtns.forEach(function (b) {
        b.classList.toggle("is-selected", b.getAttribute("data-select-body") === id);
      });
      rings.forEach(function (r) {
        r.classList.toggle("is-selected-ring", r.getAttribute("data-ring-id") === id);
      });

      if (id === "sun") {
        if (readoutName) readoutName.textContent = SUN_INFO.name;
        if (readoutStats) readoutStats.textContent = SUN_INFO.stats;
        if (readoutLink) {
          readoutLink.href = SUN_INFO.href;
          readoutLink.textContent = "Explore Planets →";
        }
        return;
      }

      var body = CELESTIAL_BODIES.find(function (p) { return p.id === id; });
      if (!body) return;

      if (readoutName) readoutName.textContent = body.name;
      if (readoutStats) {
        readoutStats.textContent = body.categoryLabel + " · " + body.distanceLabel + " · Year: " + body.yearLength + " · Gravity: " + body.gravityRatio.toFixed(2) + "× Earth";
      }
      if (readoutLink) {
        readoutLink.href = "calculator.html?planet=" + encodeURIComponent(body.id);
        readoutLink.textContent = "Weight on " + body.name + " →";
      }
    }

    planetBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectBody(btn.getAttribute("data-select-body"));
      });
    });

    selectBody("earth");
  }

  /* ------------------------------------------------------------------------
     Planets Page: Scale Strip, Filtering, Sorting & Detail Modal
     ------------------------------------------------------------------------ */
  function initPlanetsPage() {
    var grid = document.querySelector("[data-planet-grid]");
    if (!grid) return;

    var scaleRow = document.querySelector("[data-scale-row]");
    var filterBtns = document.querySelectorAll("[data-filter]");
    var sortSelect = document.querySelector("[data-sort]");
    var resultCount = document.querySelector("[data-planet-count]");

    var modal = document.querySelector("[data-planet-modal]");
    var modalClose = document.querySelector("[data-modal-close]");
    var modalGlobe = document.querySelector("[data-modal-globe]");
    var modalTitle = document.querySelector("[data-modal-title]");
    var modalSubtitle = document.querySelector("[data-modal-subtitle]");
    var modalSpecs = document.querySelector("[data-modal-specs]");
    var modalSummary = document.querySelector("[data-modal-summary]");
    var modalAtmosphere = document.querySelector("[data-modal-atmosphere]");
    var modalFact = document.querySelector("[data-modal-fact]");
    var modalCalcLink = document.querySelector("[data-modal-calc-link]");

    var activeFilter = "all";
    var activeSort = "order";
    var lastFocused = null;

    if (scaleRow) {
      scaleRow.innerHTML = CELESTIAL_BODIES.map(function (p) {
        var ringExtra = p.id === "saturn"
          ? "<span style=\"position:absolute;left:-14px;right:-14px;top:50%;height:16px;border:4px solid rgba(232,214,170,0.82);border-radius:50%;transform:translateY(-50%) rotate(-16deg);pointer-events:none;\"></span>"
          : "";
        return (
          '<button type="button" class="scale-item" data-open-planet="' + p.id + '" aria-label="Open details for ' + p.name + '">' +
            '<span class="scale-sphere-wrap">' +
              '<span style="position:relative;display:inline-block;width:' + p.scalePx + 'px;height:' + p.scalePx + 'px;border-radius:50%;background:' + p.globeCss + ';box-shadow:inset -6px -4px 12px rgba(0,0,0,0.4);">' +
                ringExtra +
              '</span>' +
            '</span>' +
            '<span class="scale-name">' + p.name + '</span>' +
            '<span class="scale-km">' + p.diameterKm.toLocaleString() + ' km</span>' +
          '</button>'
        );
      }).join("");
    }

    function openPlanetModal(id) {
      var p = CELESTIAL_BODIES.find(function (item) { return item.id === id; });
      if (!p || !modal) return;

      lastFocused = document.activeElement;
      if (modalGlobe) {
        modalGlobe.className = "globe globe-" + p.id;
      }
      if (modalTitle) modalTitle.textContent = p.name;
      if (modalSubtitle) {
        modalSubtitle.textContent = p.categoryLabel + " · Planet " + p.order + " from the Sun";
      }
      if (modalSummary) modalSummary.textContent = p.summary;
      if (modalAtmosphere) modalAtmosphere.textContent = p.atmosphere;
      if (modalFact) modalFact.textContent = p.funFact;
      if (modalCalcLink) {
        modalCalcLink.href = "calculator.html?planet=" + encodeURIComponent(p.id);
        modalCalcLink.textContent = "Calculate Weight on " + p.name;
      }
      if (modalSpecs) {
        var specs = [
          ["Distance from Sun", p.distanceLabel],
          ["Diameter", p.diameterKm.toLocaleString() + " km"],
          ["Day Length", p.dayLength],
          ["Year Length", p.yearLength],
          ["Surface Gravity", p.gravityRatio.toFixed(2) + "× Earth"],
          ["Known Moons", String(p.moons)],
          ["Temperature", p.tempC]
        ];
        modalSpecs.innerHTML = specs.map(function (s) {
          return (
            '<div>' +
              '<div class="modal-spec-label">' + s[0] + '</div>' +
              '<div class="modal-spec-value">' + s[1] + '</div>' +
            '</div>'
          );
        }).join("");
      }

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      if (modalClose) modalClose.focus();
    }

    function closePlanetModal() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    function renderGrid() {
      var list = CELESTIAL_BODIES.filter(function (p) {
        return activeFilter === "all" || p.category === activeFilter;
      });

      list.sort(function (a, b) {
        if (activeSort === "diameter") return b.diameterKm - a.diameterKm;
        if (activeSort === "moons") return b.moons - a.moons;
        if (activeSort === "day") return a.dayHours - b.dayHours;
        return a.order - b.order;
      });

      if (resultCount) {
        resultCount.textContent = "Showing " + list.length + (list.length === 1 ? " planet" : " planets");
      }

      grid.innerHTML = list.map(function (p) {
        return (
          '<button type="button" class="planet-card" data-open-planet="' + p.id + '">' +
            '<div class="planet-card-visual">' +
              '<span class="globe globe-' + p.id + '" aria-hidden="true"></span>' +
            '</div>' +
            '<div class="meta-line">' +
              '<span>' + p.categoryLabel + '</span>' +
              '<span class="meta-sep" aria-hidden="true">·</span>' +
              '<span>' + p.moons + (p.moons === 1 ? ' moon' : ' moons') + '</span>' +
            '</div>' +
            '<h3 class="planet-card-title">' + p.name + '</h3>' +
            '<p class="planet-card-summary">' + p.summary + '</p>' +
            '<div class="planet-card-stats">' +
              '<div><span class="mini-stat-label">Distance</span><span class="mini-stat-val">' + p.distanceLabel + '</span></div>' +
              '<div><span class="mini-stat-label">Diameter</span><span class="mini-stat-val">' + p.diameterKm.toLocaleString() + ' km</span></div>' +
              '<div><span class="mini-stat-label">Year</span><span class="mini-stat-val">' + p.yearLength + '</span></div>' +
              '<div><span class="mini-stat-label">Gravity</span><span class="mini-stat-val">' + p.gravityRatio.toFixed(2) + '× Earth</span></div>' +
            '</div>' +
          '</button>'
        );
      }).join("");
    }

    document.addEventListener("click", function (ev) {
      var trigger = ev.target.closest("[data-open-planet]");
      if (trigger) {
        openPlanetModal(trigger.getAttribute("data-open-planet"));
      }
    });

    if (modalClose) {
      modalClose.addEventListener("click", closePlanetModal);
    }

    if (modal) {
      modal.addEventListener("click", function (ev) {
        if (ev.target === modal) closePlanetModal();
      });
    }

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") closePlanetModal();
    });

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFilter = btn.getAttribute("data-filter") || "all";
        filterBtns.forEach(function (b) {
          var isActive = b === btn;
          b.classList.toggle("is-active", isActive);
          b.setAttribute("aria-pressed", String(isActive));
        });
        renderGrid();
      });
    });

    if (sortSelect) {
      sortSelect.addEventListener("change", function () {
        activeSort = sortSelect.value;
        renderGrid();
      });
    }

    renderGrid();
  }

  /* ------------------------------------------------------------------------
     Calculator Page: Live Weight & Jump Height Across the Solar System
     ------------------------------------------------------------------------ */
  function initCalculatorPage() {
    var grid = document.querySelector("[data-weight-grid]");
    if (!grid) return;

    var input = document.querySelector("[data-weight-input]");
    var slider = document.querySelector("[data-weight-slider]");
    var unitBtns = document.querySelectorAll("[data-unit-btn]");
    var presetBtns = document.querySelectorAll("[data-preset-kg]");
    var bonusCheck = document.querySelector("[data-include-bonus]");
    var sliderMaxLabel = document.querySelector("[data-slider-max]");
    var sliderMidLabel = document.querySelector("[data-slider-mid]");
    var lightestEl = document.querySelector("[data-summary-lightest]");
    var heaviestEl = document.querySelector("[data-summary-heaviest]");
    var jumpEl = document.querySelector("[data-summary-jump]");

    var params = new URLSearchParams(window.location.search);
    var highlightedId = params.get("planet") || "";

    var unit = "kg";
    var earthWeightKg = 30;
    var EARTH_JUMP_CM = 50; // typical kid vertical hop baseline

    function formatWeight(val) {
      if (val >= 100) return val.toFixed(1);
      return val.toFixed(2);
    }

    function getDisplayWeight(kgVal) {
      return unit === "kg" ? kgVal : kgVal * 2.20462;
    }

    function updateUnitUI() {
      unitBtns.forEach(function (b) {
        var active = b.getAttribute("data-unit-btn") === unit;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      var maxDisplay = unit === "kg" ? 150 : 330;
      if (slider) {
        slider.max = String(maxDisplay);
        slider.value = String(Math.round(Math.min(maxDisplay, getDisplayWeight(earthWeightKg))));
      }
      if (input) {
        input.value = String(Math.round(getDisplayWeight(earthWeightKg) * 10) / 10);
      }
      if (sliderMidLabel) {
        sliderMidLabel.textContent = (maxDisplay / 2) + " " + unit;
      }
      if (sliderMaxLabel) {
        sliderMaxLabel.textContent = maxDisplay + " " + unit;
      }
    }

    function renderCalculator() {
      var list = CELESTIAL_BODIES.slice();
      if (bonusCheck && bonusCheck.checked) {
        list = list.concat(BONUS_BODIES);
      }

      var maxRatio = 2.364; // Jupiter
      var lightest = list.reduce(function (min, item) {
        return item.gravityRatio < min.gravityRatio ? item : min;
      }, list[0]);
      var heaviest = list.reduce(function (max, item) {
        return item.gravityRatio > max.gravityRatio ? item : max;
      }, list[0]);

      if (lightestEl) {
        lightestEl.textContent = lightest.name + " · " + formatWeight(getDisplayWeight(earthWeightKg * lightest.gravityRatio)) + " " + unit;
      }
      if (heaviestEl) {
        heaviestEl.textContent = heaviest.name + " · " + formatWeight(getDisplayWeight(earthWeightKg * heaviest.gravityRatio)) + " " + unit;
      }
      if (jumpEl) {
        var marsJump = ((EARTH_JUMP_CM / 0.377) / 100).toFixed(2);
        jumpEl.textContent = marsJump + " m high";
      }

      grid.innerHTML = list.map(function (b) {
        var planetW = getDisplayWeight(earthWeightKg * b.gravityRatio);
        var pct = Math.max(4, Math.round((b.gravityRatio / maxRatio) * 100));
        var jumpCm = Math.round(EARTH_JUMP_CM / b.gravityRatio);
        var jumpText = jumpCm >= 100 ? (jumpCm / 100).toFixed(2) + " m" : jumpCm + " cm";
        var isHit = b.id === highlightedId;

        return (
          '<article class="weight-card' + (isHit ? ' is-highlighted' : '') + '">' +
            '<div class="weight-card-top">' +
              '<div class="weight-card-id">' +
                '<span class="weight-mini-globe" style="background:' + b.globeCss + ';" aria-hidden="true"></span>' +
                '<div>' +
                  '<div class="weight-planet-name">' + b.name + (b.category === "dwarf" ? " (Dwarf)" : "") + '</div>' +
                  '<div class="weight-gravity-ratio">Gravity: ' + b.gravityRatio.toFixed(2) + '× Earth</div>' +
                '</div>' +
              '</div>' +
              '<div class="weight-reading">' +
                '<span class="weight-reading-num">' + formatWeight(planetW) + '</span>' +
                '<span class="weight-reading-unit">' + unit + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="weight-bar-track" aria-hidden="true">' +
              '<div class="weight-bar-fill" style="width:' + pct + '%;"></div>' +
            '</div>' +
            '<div class="weight-card-foot">' +
              '<span>50 cm Earth hop = ' + jumpText + '</span>' +
              '<span>' + (isHit ? "Selected world" : (b.gravityRatio > 1 ? "Heavier pull" : b.gravityRatio < 1 ? "Lighter pull" : "Baseline")) + '</span>' +
            '</div>' +
          '</article>'
        );
      }).join("");
    }

    if (input) {
      input.addEventListener("input", function () {
        var val = parseFloat(input.value);
        if (isNaN(val) || val < 0) val = 0;
        if (val > 2000) val = 2000;
        earthWeightKg = unit === "kg" ? val : val / 2.20462;
        if (slider) {
          var maxS = parseFloat(slider.max) || 150;
          slider.value = String(Math.min(maxS, Math.round(val)));
        }
        renderCalculator();
      });
    }

    if (slider) {
      slider.addEventListener("input", function () {
        var val = parseFloat(slider.value) || 0;
        earthWeightKg = unit === "kg" ? val : val / 2.20462;
        if (input) input.value = String(val);
        renderCalculator();
      });
    }

    unitBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextUnit = btn.getAttribute("data-unit-btn");
        if (!nextUnit || nextUnit === unit) return;
        unit = nextUnit;
        updateUnitUI();
        renderCalculator();
      });
    });

    presetBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        earthWeightKg = parseFloat(btn.getAttribute("data-preset-kg")) || 30;
        updateUnitUI();
        renderCalculator();
      });
    });

    if (bonusCheck) {
      bonusCheck.addEventListener("change", renderCalculator);
    }

    updateUnitUI();
    renderCalculator();
  }

  /* ------------------------------------------------------------------------
     About Page: Reference Table + Interactive Mini-Quiz
     ------------------------------------------------------------------------ */
  function initAboutPage() {
    var tableBody = document.querySelector("[data-reference-tbody]");
    if (tableBody) {
      tableBody.innerHTML = CELESTIAL_BODIES.map(function (p) {
        return (
          '<tr>' +
            '<td><strong>' + p.name + '</strong></td>' +
            '<td>' + p.categoryLabel + '</td>' +
            '<td>' + p.distanceLabel + '</td>' +
            '<td>' + p.diameterKm.toLocaleString() + ' km</td>' +
            '<td>' + p.gravityRatio.toFixed(3) + '×</td>' +
            '<td>' + p.yearLength + '</td>' +
            '<td>' + p.moons + '</td>' +
          '</tr>'
        );
      }).join("");
    }

    var quizBox = document.querySelector("[data-quiz-box]");
    if (!quizBox) return;

    var idx = 0;
    var score = 0;
    var answered = false;

    function renderQuiz() {
      if (idx >= QUIZ_QUESTIONS.length) {
        quizBox.innerHTML =
          '<div class="quiz-meta"><span>Quiz Complete</span><span>Score: ' + score + ' / ' + QUIZ_QUESTIONS.length + '</span></div>' +
          '<h3 class="quiz-question">You answered ' + score + ' out of ' + QUIZ_QUESTIONS.length + ' astronomy questions correctly!</h3>' +
          '<p class="lead" style="font-size:0.95rem;">' +
            (score === QUIZ_QUESTIONS.length
              ? "Wonderful observatory work—you know our Solar System well!"
              : "Great exploring! Visit the Planet Atlas or Weight Calculator to test more ideas, then try again.") +
          '</p>' +
          '<div class="quiz-actions">' +
            '<button type="button" class="btn btn-brass" data-quiz-restart>Play Again</button>' +
          '</div>';
        var restartBtn = quizBox.querySelector("[data-quiz-restart]");
        if (restartBtn) {
          restartBtn.addEventListener("click", function () {
            idx = 0;
            score = 0;
            answered = false;
            renderQuiz();
          });
        }
        return;
      }

      var q = QUIZ_QUESTIONS[idx];
      answered = false;
      quizBox.innerHTML =
        '<div class="quiz-meta"><span>Question ' + (idx + 1) + ' of ' + QUIZ_QUESTIONS.length + '</span><span>Score: ' + score + '</span></div>' +
        '<h3 class="quiz-question">' + q.question + '</h3>' +
        '<div class="quiz-options">' +
          q.options.map(function (opt, i) {
            return '<button type="button" class="quiz-option" data-quiz-choice="' + i + '">' + opt + '</button>';
          }).join("") +
        '</div>' +
        '<div class="quiz-feedback" data-quiz-feedback hidden></div>' +
        '<div class="quiz-actions"><button type="button" class="btn btn-primary btn-sm" data-quiz-next hidden>' +
          (idx === QUIZ_QUESTIONS.length - 1 ? "See Final Score" : "Next Question") +
        '</button></div>';

      var optionBtns = quizBox.querySelectorAll("[data-quiz-choice]");
      var feedbackEl = quizBox.querySelector("[data-quiz-feedback]");
      var nextBtn = quizBox.querySelector("[data-quiz-next]");

      optionBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (answered) return;
          answered = true;
          var chosen = parseInt(btn.getAttribute("data-quiz-choice"), 10);
          var isCorrect = chosen === q.answer;
          if (isCorrect) score += 1;

          optionBtns.forEach(function (ob, oi) {
            ob.disabled = true;
            if (oi === q.answer) ob.classList.add("is-correct");
            else if (oi === chosen && !isCorrect) ob.classList.add("is-wrong");
          });

          if (feedbackEl) {
            feedbackEl.hidden = false;
            feedbackEl.textContent = (isCorrect ? "Correct! " : "Not quite. ") + q.explain;
          }
          if (nextBtn) nextBtn.hidden = false;
        });
      });

      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          idx += 1;
          renderQuiz();
        });
      }
    }

    renderQuiz();
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initHomePage();
    initPlanetsPage();
    initCalculatorPage();
    initAboutPage();
  });
})();
