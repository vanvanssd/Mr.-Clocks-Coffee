document.addEventListener("DOMContentLoaded", () => {

  // ===================== NAVEGACIÓN =====================
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".section");
  const menuList = document.getElementById("menuList");

  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);

      sections.forEach(section => section.classList.remove("active"));
      const targetSection = document.getElementById(targetId);
      if (targetSection) targetSection.classList.add("active");

      // cerrar menú móvil si está abierto
      menuList.classList.remove("show");
    });
  });

  // ===================== MENÚ RESPONSIVE =====================
  const menuBtn = document.getElementById("menuBtn");
  menuBtn?.addEventListener("click", () => {
    menuList.classList.toggle("show");
  });

  // ===================== CARRUSEL =====================
  const slides = document.querySelectorAll(".slide");
  const nextBtn = document.getElementById("next");
  const prevBtn = document.getElementById("prev");
  let currentSlide = 0;

  function mostrarSlide(index) {
    slides.forEach(s => s.classList.remove("active"));
    slides[index].classList.add("active");
  }

  nextBtn?.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % slides.length;
    mostrarSlide(currentSlide);
  });

  prevBtn?.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    mostrarSlide(currentSlide);
  });

  if (slides.length > 0) {
    setInterval(() => {
      currentSlide = (currentSlide + 1) % slides.length;
      mostrarSlide(currentSlide);
    }, 4000);
  }

  // ===================== MODO LECTURA =====================
  const modoBtn = document.getElementById("modoLectura");
  modoBtn?.addEventListener("click", () => {
    document.body.classList.toggle("modo-lectura");
  });

  // ===================== CAMBIO DE IDIOMA =====================
  const traductor = document.getElementById("traductor");
  traductor?.addEventListener("change", () => {
    const idioma = traductor.value;
    document.querySelectorAll("[data-es]").forEach(el => {
      el.textContent = idioma === "en" ? el.dataset.en : el.dataset.es;
    });
    document.body.classList.add("traducido");
    setTimeout(() => document.body.classList.remove("traducido"), 400);
  });

  // ===================== PARTICULAS =====================
  const canvas = document.getElementById("particles");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let particles = [];

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speedX = Math.random() - 0.5;
        this.speedY = Math.random() - 0.5;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }
      draw() {
        ctx.fillStyle = "rgba(255,255,255,0.5)";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function initParticles() {
      particles = [];
      for (let i = 0; i < 80; i++) particles.push(new Particle());
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();

    window.addEventListener("resize", () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    });
  }

  // ===================== REPRODUCTOR MP3 =====================
  const audio = document.createElement("audio");
  audio.src = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";
  audio.loop = true;
  audio.volume = 0.2;
  document.body.appendChild(audio);

  const btnAmbiental = document.getElementById("btnAmbiental");
  if (btnAmbiental) {
    btnAmbiental.addEventListener("click", () => {
      audio.paused ? audio.play() : audio.pause();
      btnAmbiental.textContent = audio.paused ? "▶ Reproducir Música" : "⏸ Pausar Música";
    });
  } else {
    const playBtn = document.createElement("button");
    playBtn.textContent = "🎵 Musica ambiente";
    Object.assign(playBtn.style, {
      position: "fixed",
      bottom: "10px",
      left: "10px",
      zIndex: "999"
    });
    document.body.appendChild(playBtn);
    playBtn.addEventListener("click", () => {
      audio.paused ? audio.play() : audio.pause();
    });
  }

  // ===================== PEDIDO Y CARRITO =====================
  let carrito = [];

  function agregarProducto(nombre, precio) {
    carrito.push({ nombre, precio });
    aplicarPromociones();
    actualizarLista();
  }

  function actualizarLista() {
    const lista = document.getElementById("lista-productos");
    if (!lista) return;

    lista.innerHTML = "";
    carrito.forEach(p => {
      const li = document.createElement("li");
      li.textContent = `${p.nombre} - $${p.precio}`;
      lista.appendChild(li);
    });
    actualizarTotal();
  }

  function actualizarTotal() {
    const total = carrito.reduce((acc, p) => acc + p.precio, 0);
    const totalInput = document.getElementById("total");
    if (totalInput) totalInput.value = "$" + total;
  }

  function aplicarPromociones() {
    const hasClub = carrito.find(p => p.nombre.includes("Club Sándwich"));
    const hasCap = carrito.find(p => p.nombre.includes("Capuchino"));

    if (hasClub && hasCap) {
      carrito = carrito.filter(p =>
        !(p.nombre.includes("Club Sándwich") || p.nombre.includes("Capuchino"))
      );
      carrito.push({ nombre: "Promo Club + Capuccino", precio: 140 });
    }

    const caramelCount = carrito.filter(p => p.nombre.includes("Caramel Machiato")).length;
    if (caramelCount >= 2 && !carrito.find(p => p.nombre.includes("Promo Galleta/Brownie"))) {
      carrito.push({ nombre: "Promo Galleta/Brownie", precio: 0 });
    }
  }

  document.querySelectorAll(".producto button.agregar").forEach(btn => {
    btn.addEventListener("click", () => {
      const prod = btn.closest(".producto");
      const nombre = prod.querySelector("h4").textContent;
      const precio = parseInt(prod.dataset.precio);
      agregarProducto(nombre, precio);
    });
  });

  // ===================== DELIVERY =====================
  const deliveryCheck = document.getElementById("delivery");
  const direccionContainer = document.getElementById("direccionContainer");

  deliveryCheck?.addEventListener("change", () => {
    if (direccionContainer)
      direccionContainer.style.display = deliveryCheck.checked ? "block" : "none";
  });

  // ===================== RECONOCIMIENTO DE VOZ =====================
  const vozBtn = document.getElementById("vozPedido");
  if (vozBtn) {
    vozBtn.addEventListener("click", () => {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        alert("Reconocimiento de voz no soportado en este navegador.");
        return;
      }
      const reconocimiento = new SpeechRec();
      reconocimiento.lang = "es-MX";

      reconocimiento.onresult = (event) => {
        const nombreInput = document.getElementById("nombre");
        if (nombreInput) nombreInput.value = event.results[0][0].transcript;
      };

      reconocimiento.onerror = (err) => {
        console.error("Error speech recognition:", err);
        alert("No se pudo usar el reconocimiento de voz.");
      };

      reconocimiento.start();
    });
  } else {
    console.warn("Botón de voz (vozPedido) no encontrado en el DOM.");
  }

  // ===================== CONFIRMAR PEDIDO Y QR =====================
  const confirmarBtn = document.getElementById("confirmar");
  confirmarBtn?.addEventListener("click", () => {
    const nombre = document.getElementById("nombre").value;

    if (!nombre || carrito.length === 0) {
      alert("Completa tu nombre y agrega productos.");
      return;
    }

    const urlDestino = "https://vanvanssd.github.io/Mr.-Clocks-Coffee-Pedido/pedido.html"; 
    generarQR(urlDestino);
  });

  function generarQR(url) {
    const canvasQR = document.getElementById("qr-code");
    new QRious({
      element: canvasQR,
      value: url,
      size: 220
    });
  }

});

