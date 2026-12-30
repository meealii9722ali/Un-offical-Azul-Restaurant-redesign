/* =========================================================
   Azul Restaurant — script.js
   Built on: jQuery 3.7 + Bootstrap 5.3
   Step 1: Header · Step 2: Hero + Info bar · Step 3: Popular Dishes + Cart
   Step 4: Happy Hour + Gift Cards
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

  /* ---------------------------------------------------------
     5. Cart — Popular Dishes
        One shared cart state drives:
        · the header badge
        · the Add to Cart / quantity stepper on each dish card
        · the cart dialog (list, quantities, subtotal)
        The cart is saved in localStorage so it survives a reload.
     --------------------------------------------------------- */
  var CART_KEY = "azul-cart";
  var X_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
               'stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>';

  // Dish catalogue, read from the markup (name, unit price, photo)
  var catalog = {};
  $(".btn-cart").each(function () {
    var $card = $(this).closest(".dish-card");
    var name = $(this).data("dish");
    catalog[name] = {
      name: name,
      price: parseFloat($card.find(".dish-price").text().replace(/[^0-9.]/g, "")) || 0,
      img: $card.find(".dish-img").attr("src")
    };
  });

  // Gift cards share the same cart; one entry per amount in the gift card dialog
  function giftName(amount) {
    return "$" + amount + " Gift Card";
  }

  $("#giftForm input[name='giftAmount']").each(function () {
    var name = giftName(this.value);
    catalog[name] = { name: name, price: parseFloat(this.value), img: "assets/gift-card.svg" };
  });

  var cart = loadCart();

  var cartToast = bootstrap.Toast.getOrCreateInstance(document.getElementById("cartToast"), { delay: 2200 });

  function loadCart() {
    var saved = {};
    try {
      saved = JSON.parse(window.localStorage.getItem(CART_KEY)) || {};
    } catch (e) {
      saved = {};
    }
    var clean = {};
    $.each(saved, function (name, qty) {
      if (catalog[name] && qty > 0) {
        clean[name] = Math.min(parseInt(qty, 10), 99);
      }
    });
    return clean;
  }

  function saveCart() {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (e) {
      // Storage unavailable — the cart still works for this visit
    }
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function money(n) {
    return "$" + n.toFixed(2).replace(/\.00$/, "");
  }

  function totalQty() {
    var total = 0;
    $.each(cart, function (name, qty) { total += qty; });
    return total;
  }

  function subtotal() {
    var total = 0;
    $.each(cart, function (name, qty) { total += qty * catalog[name].price; });
    return total;
  }

  function itemsLabel(n) {
    return n + (n === 1 ? " item" : " items");
  }

  function showToast(message) {
    $("#cartToastBody").text(message);
    cartToast.show();
  }

  function bumpBadge() {
    var el = $("#cartCount")[0];
    el.classList.remove("is-bumping");
    void el.offsetWidth; // restart the animation
    el.classList.add("is-bumping");
  }

  $("#cartCount").on("animationend", function () {
    $(this).removeClass("is-bumping");
  });

  function setQty(name, qty) {
    if (qty <= 0) {
      delete cart[name];
    } else {
      cart[name] = Math.min(qty, 99);
    }
    saveCart();
    render();
  }

  // Keep keyboard focus on a sensible control after the UI re-renders or hides it
  function keepFocus($scope, name, $prev) {
    if ($prev[0].isConnected && $prev.is(":visible")) {
      return;
    }
    var $candidates = $scope.find("button").filter(function () {
      return this.offsetParent !== null && !this.disabled;
    });
    var $sameDish = $candidates.filter(function () {
      return $(this).data("dish") === name;
    });
    var $target = $sameDish.filter("[data-step='1']").first();
    if (!$target.length) { $target = $sameDish.first(); }
    if (!$target.length) { $target = $candidates.first(); }
    if (!$target.length) { $target = $("#browseMenuBtn"); }
    if ($target.length) { $target[0].focus({ preventScroll: true }); }
  }

  /* ---- Actions ---- */

  // "Add to Cart" on a dish card
  $(document).on("click", ".btn-cart", function () {
    var $btn = $(this);
    var name = $btn.data("dish");

    setQty(name, (cart[name] || 0) + 1);
    bumpBadge();
    showToast(name + " added to cart");
    keepFocus($btn.closest(".dish-foot"), name, $btn);
  });

  // + / − buttons (dish cards and cart dialog)
  $(document).on("click", ".qty-btn", function () {
    var $btn = $(this);
    var name = $btn.data("dish");
    var step = parseInt($btn.data("step"), 10);
    var $scope = $btn.closest("#cartList, .dish-foot");

    setQty(name, (cart[name] || 0) + step);
    keepFocus($scope, name, $btn);
  });

  // Trash / × button inside the cart dialog
  $(document).on("click", ".cart-remove", function () {
    var $btn = $(this);
    var $scope = $btn.closest("#cartList");
    setQty($btn.data("dish"), 0);
    keepFocus($scope, $btn.data("dish"), $btn);
  });

  $("#clearCartBtn").on("click", function () {
    cart = {};
    saveCart();
    render();
  });

  $("#checkoutBtn").on("click", function () {
    if (totalQty() > 0) {
      showToast("Checkout is coming soon — your cart is saved");
    }
  });

  $("#browseMenuBtn").on("click", function () {
    // Close the dialog first, then scroll to the menu once it has closed
    $("#cartModal").one("hidden.bs.modal", function () {
      var menu = document.getElementById("menu");
      if (menu) { menu.scrollIntoView({ behavior: "smooth" }); }
    });
  });

  /* ---- Rendering ---- */

  function render() {
    var count = totalQty();

    // Header badge + accessible label
    $("#cartCount").text(count).toggleClass("d-none", count === 0);
    $("#cartBtn").attr("aria-label", "View cart, " + itemsLabel(count));

    // Dish cards: "Add to Cart" when empty, quantity stepper once added
    $(".btn-cart").each(function () {
      var name = $(this).data("dish");
      var qty = cart[name] || 0;
      var $foot = $(this).closest(".dish-foot");

      $(this).toggleClass("d-none", qty > 0);
      $foot.find(".qty-stepper")
           .toggleClass("d-none", qty === 0)
           .find(".qty-value").text(qty);
    });

    renderCartDialog(count);
  }

  function renderCartDialog(count) {
    var names = Object.keys(cart);
    var html = "";

    names.forEach(function (name) {
      var item = catalog[name];
      var qty = cart[name];
      var n = esc(name);

      html +=
        '<li class="cart-item">' +
          '<img class="cart-thumb" src="' + esc(item.img) + '" alt="">' +
          '<div class="cart-info">' +
            '<div class="cart-row">' +
              '<div>' +
                '<p class="cart-name">' + n + '</p>' +
                '<p class="cart-unit">' + money(item.price) + ' each</p>' +
              '</div>' +
              '<button type="button" class="cart-remove" data-dish="' + n + '" aria-label="Remove ' + n + ' from cart">' +
                X_ICON +
              '</button>' +
            '</div>' +
            '<div class="cart-row mt-2">' +
              '<div class="qty-stepper qty-stepper-sm" role="group" aria-label="Quantity for ' + n + '">' +
                '<button type="button" class="qty-btn" data-dish="' + n + '" data-step="-1"' +
                  (qty <= 1 ? ' disabled' : '') + ' aria-label="Decrease quantity">&minus;</button>' +
                '<span class="qty-value" aria-live="polite">' + qty + '</span>' +
                '<button type="button" class="qty-btn" data-dish="' + n + '" data-step="1" aria-label="Increase quantity">+</button>' +
              '</div>' +
              '<span class="cart-line">' + money(item.price * qty) + '</span>' +
            '</div>' +
          '</div>' +
        '</li>';
    });

    $("#cartList").html(html);

    var isEmpty = names.length === 0;
    $("#cartEmpty").toggleClass("d-none", !isEmpty);
    $("#cartFooter").toggleClass("d-none", isEmpty);
    $("#cartSub").text(isEmpty ? "No items yet" : itemsLabel(count));
    $("#cartTotal").text(money(subtotal()));
    $("#checkoutBtn").prop("disabled", isEmpty);
  }

  render();

  /* ---------------------------------------------------------
     6. Gift cards — pick an amount, add it to the cart
     --------------------------------------------------------- */
  function selectedGiftAmount() {
    return $("#giftForm input[name='giftAmount']:checked").val();
  }

  function updateGiftPreview() {
    $("#giftPreviewAmount").text("$" + selectedGiftAmount());
  }

  $("#giftForm").on("change", "input[name='giftAmount']", updateGiftPreview);
  updateGiftPreview(); // the browser may restore an earlier choice on reload

  $("#giftForm").on("submit", function (e) {
    e.preventDefault();
    var name = giftName(selectedGiftAmount());

    setQty(name, (cart[name] || 0) + 1);
    bootstrap.Modal.getOrCreateInstance(document.getElementById("giftModal")).hide();
    bumpBadge();
    showToast(name + " added to cart");
  });

  /* ---------------------------------------------------------
     7. Happy Hour — label the slot that is on now, or the next one
        Uses the restaurant's clock (Mill Creek, WA), not the visitor's
     --------------------------------------------------------- */
  function restaurantMinutes() {
    var clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: "America/Los_Angeles", hour: "2-digit", minute: "2-digit", hour12: false
    }).format(new Date());
    return toMinutes(clock);
  }

  function toMinutes(hhmm) {
    var parts = hhmm.split(":");
    return (parseInt(parts[0], 10) % 24) * 60 + parseInt(parts[1], 10);
  }

  function updateHappyHour() {
    var now = restaurantMinutes();
    var $slots = $(".happy-slot");

    var $current = $slots.filter(function () {
      return now >= toMinutes($(this).attr("data-start")) && now < toMinutes($(this).attr("data-end"));
    });
    var $next = $slots.filter(function () {
      return now < toMinutes($(this).attr("data-start"));
    }).first();
    if (!$next.length) { $next = $slots.first(); } // after the last slot: tomorrow's first one

    $slots.removeClass("is-now").find(".slot-state").text("");
    if ($current.length) {
      $current.addClass("is-now").find(".slot-state").text("On now");
    } else {
      $next.find(".slot-state").text("Up next");
    }
  }

  updateHappyHour();
  window.setInterval(updateHappyHour, 30000);
});
