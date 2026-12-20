/*!
 * Start Bootstrap - Agency v7.0.12 (https://startbootstrap.com/theme/agency)
 * Copyright 2013-2023 Start Bootstrap
 * Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-agency/blob/master/LICENSE)
 */
//
// Scripts
//

window.addEventListener("DOMContentLoaded", (event) => {
  // Navbar shrink function
  var navbarShrink = function () {
    const navbarCollapsible = document.body.querySelector("#mainNav");
    if (!navbarCollapsible) {
      return;
    }
    if (window.scrollY === 0) {
      navbarCollapsible.classList.remove("navbar-shrink");
    } else {
      navbarCollapsible.classList.add("navbar-shrink");
    }
  };

  // Shrink the navbar
  navbarShrink();

  // Shrink the navbar when page is scrolled
  document.addEventListener("scroll", navbarShrink);

  //  Activate Bootstrap scrollspy on the main nav element
  const mainNav = document.body.querySelector("#mainNav");
  if (mainNav) {
    new bootstrap.ScrollSpy(document.body, {
      target: "#mainNav",
      rootMargin: "0px 0px -40%",
    });
  }

  // Collapse responsive navbar when toggler is visible
  const navbarToggler = document.body.querySelector(".navbar-toggler");
  const responsiveNavItems = [].slice.call(document.querySelectorAll("#navbarResponsive .nav-link"));
  responsiveNavItems.map(function (responsiveNavItem) {
    responsiveNavItem.addEventListener("click", () => {
      if (window.getComputedStyle(navbarToggler).display !== "none") {
        navbarToggler.click();
      }
    });
  });
});

// ==========================================
// INTEGRASI FORM KOPI SENJA DENGAN GOOGLE SHEETS
// ==========================================

const scriptURL = "https://script.google.com/macros/s/AKfycbwB31xKR5Qs32msVI-V_25wHaS58hY2O507wEGYE2a8s9ldNoz-rxluObzt3lQycMck/exec";

// Fungsi untuk mengirim data formulir
async function kirimPemesanan(form, formType) {
  const formData = new FormData(form);

  let data = {
    formType: formType,
    nama: formData.get("nama"),
    whatsapp: formData.get("whatsapp"),
  };

  // Data khusus pemesanan acara
  if (formType === "acara") {
    data.jenis_acara = formData.get("jenis_acara");
    data.tanggal = formData.get("tanggal");
    data.jumlah_tamu = formData.get("jumlah_tamu");
  }

  // Data khusus pemesanan online
  if (formType === "online") {
    data.menu = formData.get("menu");
    data.jumlah = formData.get("jumlah");
    data.metode_pengambilan = formData.get("metode_pengambilan");
  }

  try {
    await fetch(scriptURL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(data),
    });

    alert("Permintaan pengiriman telah dilakukan. " + "Silakan periksa Google Sheets untuk memastikan data tersimpan.");

    form.reset();
  } catch (error) {
    console.error("Gagal mengirim data:", error);
    alert("Terjadi kesalahan saat mengirim data. Silakan coba kembali.");
  }
}

// Menghubungkan formulir dengan fungsi pengiriman
document.addEventListener("DOMContentLoaded", function () {
  const formAcara = document.getElementById("formPemesananAcara");
  const formOnline = document.getElementById("formPemesananOnline");

  if (formAcara) {
    formAcara.addEventListener("submit", function (event) {
      event.preventDefault();
      kirimPemesanan(formAcara, "acara");
    });
  }

  if (formOnline) {
    formOnline.addEventListener("submit", function (event) {
      event.preventDefault();
      kirimPemesanan(formOnline, "online");
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  console.log("Kopi Senja JavaScript berhasil dimuat.");

  const formAcara = document.getElementById("formPemesananAcara");
  const formOnline = document.getElementById("formPemesananOnline");

  console.log("Form Acara ditemukan:", !!formAcara);
  console.log("Form Online ditemukan:", !!formOnline);
});
