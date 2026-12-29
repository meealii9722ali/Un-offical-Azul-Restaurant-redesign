/* =========================================================
   Azul Restaurant — script.js
   Built on: jQuery 3.7 + Bootstrap 5.3
   Step 1: Header · Step 2: Hero + Info bar
   ========================================================= */

$(function () {
  "use strict";

  /* ---------------------------------------------------------
     1. Header shadow on scroll (jQuery)
     --------------------------------------------------------- */
  var $header = $(".site-header");

  function updateHeaderShadow() {
    $header.toggleClass("is-scrolled", $(window).scrollTop() > 8);
  }

  $(window).on("scroll", updateHeaderShadow);
  updateHeaderShadow();

  /* ---------------------------------------------------------
     2. Close the Bootstrap collapse menu after a link is tapped
     --------------------------------------------------------- */
  $("#mainNav").on("click", "a", function () {
    var $menu = $("#mainNav");
    if ($menu.hasClass("show")) {
      $menu.collapse("hide");
    }
  });

  /* ---------------------------------------------------------
     3. Highlight the nav link of the section currently in view
        (lightweight jQuery scrollspy)
     --------------------------------------------------------- */
  var $navLinks = $(".site-header .nav-link");

  function updateActiveLink() {
    var scrollPos = $(window).scrollTop() + 140;
    var currentId = "top";

    $("main section[id]").each(function () {
      if ($(this).offset().top <= scrollPos) {
        currentId = this.id;
      }
    });

    // The hero belongs to "Home"
    if (currentId === "home") {
      currentId = "top";
    }

    $navLinks.removeClass("active")
             .filter('[href="#' + currentId + '"]')
             .addClass("active");
  }

  $(window).on("scroll", updateActiveLink);
  updateActiveLink();

  /* ---------------------------------------------------------
     4. Hero entrance animation
     --------------------------------------------------------- */
  $(window).on("load", function () {
    $(".hero-inner").addClass("is-visible");
  });

  // Fallback in case the load event already fired before jQuery ran
  if (document.readyState === "complete") {
    $(".hero-inner").addClass("is-visible");
  }
});
