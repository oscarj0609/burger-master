
// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
      showToast("Todos los campos son obligatorios", "error");
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        showToast(data.error || "Error al iniciar sesión", "error");
        return;
      }

      // Guardar sesión
      localStorage.setItem("user", JSON.stringify(data.session.user));

      showToast("Bienvenido", "success");

      setTimeout(() => {
        window.location.href = "/index.html";
      }, 1500);

    } catch (err) {
      showToast("Error del servidor", "error");
    }
  });
}


//  REGISTER

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
const apellido = document.getElementById("apellido").value.trim();
const email = document.getElementById("email").value.trim();
const password = document.getElementById("password").value.trim();

if (!nombre || !apellido || !email || !password) {
  showToast("Completa todos los campos", "error");
  return;
}

    if (password.length < 8) {
      showToast("La contraseña debe tener mínimo 8 caracteres", "error");
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/api/auth/register", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
        email,
        password
      }) 
      });

      const data = await res.json();

      if (!res.ok) {
        showToast(data.error || "Error al registrar", "error");
        return;
      }

      showToast("Cuenta creada con éxito", "success");

      setTimeout(() => {
        window.location.href = "/login.html";
      }, 1500);

    } catch (err) {
      showToast("Error del servidor", "error");
    }
  });
}


// VOTAR

async function votar(burgerId) {
  const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
  showToast("Debes iniciar sesión", "error");
  return;
}
  try {
    const res = await fetch("http://localhost:3001/api/votes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
  burger_id: burgerId
})
    });

    const data = await res.json();
    console.log(data);
    if (!res.ok) {
      showToast("UPS, ya votaste por esta burger", "error");
      return;
    }

    showToast("Voto registrado exitosamente", "success");

  } catch (err) {
    showToast("Error al votar", "error");
  }
}


// TOAST 
 
function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerText = message;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3001);
}

// EVENTOS DE BOTONES 
if (document.querySelector(".vote-btn")) {
  document.querySelectorAll(".vote-btn").forEach(button => {
    button.addEventListener("click", async (e) => {

      const card = e.target.closest(".vote-card");
      const burgerId = card.getAttribute("data-id");

      votar(burgerId);

    });
  });
}

// BOTÓN HERO
const heroBtn = document.querySelector(".hero-btn");

if (heroBtn) {
  heroBtn.addEventListener("click", () => {

    const firstCard = document.querySelector(".vote-card");

    if (firstCard) {
      firstCard.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

  });
}
  // ESTRELLAS
  document.querySelectorAll(".stars").forEach(starContainer => {

    const stars = starContainer.querySelectorAll(".star");

    stars.forEach(star => {
      star.addEventListener("click", () => {

        const value = star.getAttribute("data-value");

        // Guardar rating
        starContainer.setAttribute("data-rating", value);

        // Pintar estrellas
        stars.forEach(s => {
          if (s.getAttribute("data-value") <= value) {
            s.style.color = "gold";
          } else {
            s.style.color = "#ccc";
          }
        });

      });
    });

  });

  //  CONTROL LOGIN NAVBAR
const loginBtn = document.querySelector(".login-btn");
const user = JSON.parse(localStorage.getItem("user"));

if (loginBtn) {
  if (user) {
  // Mostrar nombre en vez de "Cerrar sesión"
  loginBtn.textContent = `Hola, ${user.email.split("@")[0]}`;

  loginBtn.addEventListener("click", () => {
    localStorage.removeItem("user");
    window.location.reload();
  });
}

  } else {
    loginBtn.textContent = "Iniciar sesión";

    loginBtn.addEventListener("click", () => {
      window.location.href = "/login.html";
    });
  }



// CONTROL LOGIN NAVBAR
document.addEventListener("DOMContentLoaded", () => {

  console.log("JS cargado");

  // 🔹 Obtener usuario y botón
  const user = JSON.parse(localStorage.getItem("user"));
  const loginBtn = document.querySelector(".login-btn");

  // 🔹 Manejo del botón login
  if (loginBtn) {

    if (user) {
      loginBtn.textContent = `Hola, ${user.email.split("@")[0]}`;

      loginBtn.addEventListener("click", () => {
        localStorage.removeItem("user");
        window.location.reload();
      });

    } else {
      loginBtn.textContent = "Iniciar sesión";

      loginBtn.addEventListener("click", () => {
        window.location.href = "/login.html";
      });
    }

  }

  // Cargar ranking
  cargarRanking();

});

// RANKING
async function cargarRanking() {
  try {
    console.log("🔥 Ejecutando ranking...");

    const container = document.querySelector("#ranking-container");

    if (!container) {
      console.log("❌ No existe el contenedor");
      return;
    }

    const res = await fetch("http://localhost:3001/api/votes/ranking");
    const data = await res.json();

    console.log("📊 Datos:", data);

    if (!data || data.length === 0) {
      container.innerHTML = "<p>No hay votos aún 😢</p>";
      return;
    }

    // 🔥 DATA DE HAMBURGUESAS (PRIMERO)
    const burgerData = {
      1: {
        nombre: "Déjà Blue",
        imagen: "images/deja-blue.png"
      },
      2: {
        nombre: "La Heredera",
        imagen: "images/la-heredera.png"
      },
      3: {
        nombre: "Mística",
        imagen: "images/mistica.png"
      },
      4: {
        nombre: "La Vagabunda",
        imagen: "images/la-vagabunda.png"
      },
      5: {
        nombre: "La Mestiza",
        imagen: "images/la-mestiza.png"
      },
      6: {
        nombre: "Orión",
        imagen: "images/orion.png"
      },
      7: {
        nombre: "Origenmaster",
        imagen: "images/Origenmaster.png"
      },
      8: {
        nombre: "La Troca",
        imagen: "images/la-troca.png"
      }
    };

    // 🔥 ORDENAR BIEN
    const sorted = data.sort((a, b) => b.votos - a.votos);
    const top3 = sorted.slice(0, 3);

    console.log("TOP3 FINAL:", top3);

    // 🔥 LIMPIAR UNA SOLA VEZ
    container.innerHTML = "";

    top3.forEach((item, index) => {

      let positionClass = "";

      if (index === 0) positionClass = "first";
      else if (index === 1) positionClass = "second";
      else positionClass = "third";

      const burger = burgerData[item.burger_id];

      console.log("ID:", item.burger_id);
      console.log("BURGER:", burger);
      
      if (!burger) {
        console.log("❌ No existe burger:", item.burger_id);
        return;
      }

      container.innerHTML += `
        <div class="rank-card ${positionClass}">
          <span class="rank-number">${index + 1}</span>

          <img src="${burger.imagen}" alt="${burger.nombre}">

          <h3>${burger.nombre}</h3>
          <p class="votes">${item.votos} votos</p>
        </div>
      `;
    });

  } catch (error) {
    console.error("❌ Error:", error);
  }
}