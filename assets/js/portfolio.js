/*
 * Centralized Portfolio Controller for Ramindu Weniwelkola
 * 1. Renders the shared left sidebar from one single source of truth across all pages.
 * 2. Handles Home button smooth-scroll (on index.html) and navigation (on project pages).
 * 3. Runs ScrollSpy highlighting for active sections on index.html.
 * 4. Runs the interactive Gallery with 5-second auto-rotation and zero scroll-jump bugs.
 */

(function () {
  "use strict";

  var ICON_HOME =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M3 10.5L12 3l9 7.5"></path>' +
    '<path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"></path>' +
    "</svg>";

  var ICON_PHONE =
    '<svg class="inline-icon" viewBox="0 0 24 24" fill="none" stroke="#f56a6a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>' +
    "</svg>";

  var ICON_EMAIL =
    '<svg class="inline-icon" viewBox="0 0 24 24" fill="none" stroke="#f56a6a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="2" y="4" width="20" height="16" rx="2"></rect>' +
    '<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>' +
    "</svg>";

  var ICON_PDF =
    '<svg class="inline-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="#d93025"></path>' +
    '<path d="M14 2v6h6" fill="#f28b82"></path>' +
    '<text x="12" y="17" text-anchor="middle" fill="#ffffff" font-size="6.2" font-weight="700" font-family="DM Sans, Arial, sans-serif">PDF</text>' +
    "</svg>";

  var GALLERY_ITEMS = [
    {
      src: "images/gallery/01_convocation_chancellor.jpg",
      title: "University of Moratuwa Convocation",
      description:
        "Receiving the B.Sc. Engineering (Hons.) in Mechanical Engineering (First Class Honours, Mechatronic Systems Engineering) from the Chancellor at the University of Moratuwa."
    },
    {
      src: "images/gallery/02_imeche_best_project.jpg",
      title: "IMechE Best Project Award 2025",
      description:
        "Receiving the Institution of Mechanical Engineers (IMechE) Best Project Award 2025 for achieving the highest individual Final Year Project evaluation score across the Mechanical Engineering batch (120 students)."
    },
    {
      src: "images/gallery/03_vorac_demo.jpg",
      title: "VORAC Final Year Project Demonstration",
      description:
        "Live physical demonstration of the 7-DoF vision-guided oblique swivel joint redundant manipulator navigating an emulated confined-space test rig."
    },
    {
      src: "images/gallery/04_mercon_oral.jpg",
      title: "IEEE MERCon 2026 Oral Presentation",
      description:
        "Presenting the five-parameter meta-heuristic kinematic calibration framework for low-cost rotational 3D laser triangulation scanners at IEEE MERCon 2026."
    },
    {
      src: "images/gallery/05_mercon_poster.jpg",
      title: "IEEE MERCon 2026 Poster Presentation",
      description:
        "Presenting the Particle Swarm Optimization-based 3D point cloud pipeline shape reconstruction methodology at IEEE MERCon 2026."
    },
    {
      src: "images/gallery/06_mers_poster.jpg",
      title: "MERS 2025 Poster Presentation",
      description:
        "Presenting the optimal gear train design study for compact hollow rotary actuators at the Mechanical Engineering Research Symposium (MERS 2025), University of Moratuwa."
    },
    {
      src: "images/gallery/07_intake25_inauguration.jpg",
      title: "Mechanical Engineering Intake 2025 Inauguration",
      description:
        "Addressing incoming Mechanical Engineering undergraduates during the Intake 2025 inauguration program at the Department of Mechanical Engineering, University of Moratuwa."
    },
    {
      src: "images/gallery/08_sdust_exchange.jpg",
      title: "SDUST-UoM Research Exchange Completion",
      description:
        "Receiving the research exchange completion certificate at the College of Mechanical and Electronic Engineering, Shandong University of Science and Technology (SDUST), Qingdao, China."
    },
    {
      src: "images/gallery/09_iet_ansell_award.jpg",
      title: "IET Annual Technical Conference 2024 Co-Author Award",
      description:
        "Recognized with the Ansell Lanka Vision and AI Team at the IET Annual Technical Conference 2024 for work on laser profile-based in-line former defect inspection."
    },
    {
      src: "images/gallery/10_mercon_2026.jpg",
      title: "IEEE MERCon 2026",
      description:
        "Attending the 2026 Moratuwa Engineering Research Conference (IEEE MERCon 2026) at the University of Moratuwa, where two papers on 3D laser scanning and point cloud reconstruction were presented."
    },
    {
      src: "images/gallery/11_sdust_farewell_group.jpg",
      title: "SDUST-UoM Exchange Program Farewell",
      description:
        "University of Moratuwa Mechatronics students with faculty members at the Farewell Meeting of the SDUST-UoM Exchange Project, College of Mechanical and Electronic Engineering, Shandong University of Science and Technology."
    }
  ];

  function isHomePage() {
    return document.body.getAttribute("data-page") === "home";
  }

  /* ------------------------------------------------------------------------
     1. Single-Source-of-Truth Shared Left Sidebar
     Edit contact info, role, photo, or links here once to update all pages.
     ------------------------------------------------------------------------ */
  function renderSidebar() {
    var sidebar = document.getElementById("sidebar");
    if (!sidebar) return;

    var homeHref = isHomePage() ? "#top" : "index.html";

    sidebar.innerHTML =
      '<div class="inner">' +
        '<a href="' + homeHref + '" class="sidebar-home-btn" data-home-action="true" title="Home" aria-label="Home">' +
          ICON_HOME +
        "</a>" +
        '<section class="sidebar-profile">' +
          '<img src="images/ME.jpeg" alt="Ramindu Weniwelkola" class="sidebar-avatar" />' +
          '<h2 class="sidebar-name">Ramindu Weniwelkola</h2>' +
          '<div class="sidebar-role">' +
            '<span class="sidebar-role-line role-primary">Temporary Lecturer</span>' +
            '<span class="sidebar-role-line">Dept. of Mechanical Engineering</span>' +
            '<span class="sidebar-role-line">University of Moratuwa</span>' +
            '<div class="sidebar-role-focus">' +
              "<strong>Prospective PhD Candidate</strong><br />" +
              "Robotics, Mechatronics &amp; Computer Vision" +
            "</div>" +
          "</div>" +
          '<ul class="sidebar-contact">' +
            '<li>' + ICON_PHONE + '<a href="tel:+94772322298">(+94) 772322298</a></li>' +
            '<li>' + ICON_EMAIL + '<a href="mailto:raminduw@uom.ac.lk">raminduw@uom.ac.lk</a></li>' +
            '<li class="contact-linkedin"><img src="assets/logos/linkedin_logo.jpg" alt="LinkedIn" class="inline-logo-icon" /><a href="https://www.linkedin.com/in/ramindu-weniwelkola" target="_blank" rel="noopener">LinkedIn Profile</a></li>' +
          "</ul>" +
          '<a href="assets/docs/CV_Ramindu_Weniwelkola.pdf" target="_blank" rel="noopener" class="button primary small sidebar-cv-btn">' +
            ICON_PDF + " Download / View CV" +
          "</a>" +
        "</section>" +
        '<nav class="sidebar-nav" aria-label="Primary sections">' +
          '<h3 class="sidebar-nav-title">Sections</h3>' +
          "<ul>" +
            '<li><a href="index.html#projects" data-section="projects" class="is-active">Projects</a></li>' +
            '<li><a href="index.html#publications" data-section="publications">Publications</a></li>' +
            '<li><a href="index.html#experience" data-section="experience">Experience</a></li>' +
            '<li><a href="index.html#education" data-section="education">Education</a></li>' +
            '<li><a href="index.html#achievements" data-section="achievements">Achievements</a></li>' +
            '<li><a href="index.html#service" data-section="service">Leadership &amp; Service</a></li>' +
            '<li><a href="index.html#gallery" data-section="gallery">Gallery</a></li>' +
          "</ul>" +
        "</nav>" +
        '<footer id="footer">' +
          '<p class="copyright">&copy; K.T.R.J. Weniwelkola. Design base: <a href="https://html5up.net" target="_blank" rel="noopener">HTML5 UP</a>.</p>' +
        "</footer>" +
      "</div>";
  }

  /* ------------------------------------------------------------------------
     2. Home Button Smooth-Scroll & Hash Navigation
     ------------------------------------------------------------------------ */
  function initHomeButtons() {
    var homeTriggers = document.querySelectorAll("[data-home-action]");

    homeTriggers.forEach(function (btn) {
      btn.addEventListener("click", function (event) {
        if (isHomePage()) {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
          if (window.location.hash) {
            history.replaceState(null, "", window.location.pathname);
          }
        }
      });
    });

    if (isHomePage()) {
      document.querySelectorAll(".sidebar-nav a[data-section]").forEach(function (link) {
        link.addEventListener("click", function (event) {
          var targetId = link.getAttribute("data-section");
          var targetEl = document.getElementById(targetId);
          if (targetEl) {
            event.preventDefault();
            if (targetId === "projects") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
              targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Active Section Highlighting on index.html
     ------------------------------------------------------------------------ */
  function initScrollSpy() {
    if (!isHomePage()) return;

    var navLinks = Array.prototype.slice.call(
      document.querySelectorAll(".sidebar-nav a[data-section]")
    );
    if (!navLinks.length || !("IntersectionObserver" in window)) return;

    var sections = navLinks
      .map(function (link) {
        return document.getElementById(link.getAttribute("data-section"));
      })
      .filter(Boolean);

    function setActive(sectionId) {
      navLinks.forEach(function (link) {
        var match = link.getAttribute("data-section") === sectionId;
        link.classList.toggle("is-active", match);
      });
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-15% 0px -70% 0px",
        threshold: 0.01
      }
    );

    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  /* ------------------------------------------------------------------------
     4. Interactive Gallery Showcase (5-Second Auto-Rotate, Zero Scroll Jump)
     ------------------------------------------------------------------------ */
  function initGallery() {
    var root = document.getElementById("portfolio-gallery");
    if (!root || !GALLERY_ITEMS.length) return;

    var currentIndex = 0;
    var autoTimer = null;
    var AUTO_INTERVAL_MS = 5000;

    var imgEl = root.querySelector("#gallery-main-img");
    var counterEl = root.querySelector("#gallery-counter");
    var titleEl = root.querySelector("#gallery-title");
    var descEl = root.querySelector("#gallery-desc");
    var prevBtn = root.querySelector("#gallery-prev");
    var nextBtn = root.querySelector("#gallery-next");
    var thumbsWrap = root.querySelector("#gallery-thumbs");

    var thumbButtons = [];

    GALLERY_ITEMS.forEach(function (item, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-thumb-btn";
      btn.setAttribute("aria-label", "View photo " + (idx + 1) + ": " + item.title);
      btn.innerHTML =
        '<img src="' +
        item.src +
        '" alt="' +
        item.title.replace(/"/g, "&quot;") +
        '" loading="lazy" />';
      btn.addEventListener("click", function () {
        render(idx, true);
        restartAutoRotate();
      });
      thumbsWrap.appendChild(btn);
      thumbButtons.push(btn);
    });

    function keepThumbVisibleHorizontally(btn) {
      if (!btn || !thumbsWrap) return;
      var btnLeft = btn.offsetLeft;
      var btnRight = btnLeft + btn.offsetWidth;
      var viewLeft = thumbsWrap.scrollLeft;
      var viewRight = viewLeft + thumbsWrap.clientWidth;

      if (btnLeft < viewLeft) {
        thumbsWrap.scrollLeft = btnLeft - 8;
      } else if (btnRight > viewRight) {
        thumbsWrap.scrollLeft = btnRight - thumbsWrap.clientWidth + 8;
      }
    }

    function render(index, scrollThumbBar) {
      currentIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      var item = GALLERY_ITEMS[currentIndex];

      imgEl.classList.remove("img-missing");
      imgEl.src = item.src;
      imgEl.alt = item.title;
      counterEl.textContent =
        "Photo " + (currentIndex + 1) + " of " + GALLERY_ITEMS.length;
      titleEl.textContent = item.title;
      descEl.textContent = item.description;

      thumbButtons.forEach(function (btn, idx) {
        btn.classList.toggle("is-active", idx === currentIndex);
      });

      if (scrollThumbBar) {
        keepThumbVisibleHorizontally(thumbButtons[currentIndex]);
      }
    }

    function startAutoRotate() {
      stopAutoRotate();
      autoTimer = window.setInterval(function () {
        render(currentIndex + 1, true);
      }, AUTO_INTERVAL_MS);
    }

    function stopAutoRotate() {
      if (autoTimer !== null) {
        window.clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    function restartAutoRotate() {
      stopAutoRotate();
      startAutoRotate();
    }

    prevBtn.addEventListener("click", function () {
      render(currentIndex - 1, true);
      restartAutoRotate();
    });

    nextBtn.addEventListener("click", function () {
      render(currentIndex + 1, true);
      restartAutoRotate();
    });

    root.addEventListener("mouseenter", stopAutoRotate);
    root.addEventListener("mouseleave", startAutoRotate);

    document.addEventListener("keydown", function (event) {
      var rect = root.getBoundingClientRect();
      var inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inView) return;

      if (event.key === "ArrowLeft") {
        render(currentIndex - 1, true);
        restartAutoRotate();
      } else if (event.key === "ArrowRight") {
        render(currentIndex + 1, true);
        restartAutoRotate();
      }
    });

    render(0, false);
    startAutoRotate();
  }

  /* ------------------------------------------------------------------------
     5. Inject Crisp PDF Logo into Every PDF Download Button
     ------------------------------------------------------------------------ */
  function initPdfIcons() {
    document.querySelectorAll("[data-pdf-btn]").forEach(function (btn) {
      if (!btn.querySelector("svg")) {
        btn.insertAdjacentHTML("afterbegin", ICON_PDF);
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Graceful Missing Image Handler
     ------------------------------------------------------------------------ */
  function initImageFallbacks() {
    document.querySelectorAll("img").forEach(function (img) {
      img.addEventListener("error", function () {
        img.classList.add("img-missing");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderSidebar();
    initHomeButtons();
    initScrollSpy();
    initGallery();
    initPdfIcons();
    initImageFallbacks();
  });
})();
