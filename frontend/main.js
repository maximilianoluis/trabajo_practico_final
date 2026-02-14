// ---------------------------
// CARGAR PRODUCTOS
// ---------------------------
const productosContainer = document.getElementById("productos");

async function cargarProductos() {
  try {
    const res = await fetch("http://localhost:3000/api/productos");
    const productos = await res.json();

    productosContainer.innerHTML = ""; // limpiar antes

    productos.forEach(producto => {
      const div = document.createElement("div");
      div.classList.add("producto");

      div.innerHTML = `
        <h3>${producto.nombre}</h3>
        <p>${producto.descripcion}</p>
        <p>Precio: $${producto.precio}</p>
      `;

      productosContainer.appendChild(div);
    });
  } catch (error) {
    console.error("Error al cargar productos:", error);
    productosContainer.innerHTML = "<p>No se pudieron cargar los productos.</p>";
  }
}

cargarProductos();

// ---------------------------
// FORMULARIO DE CONTACTO
// ---------------------------
const formContacto = document.getElementById("form-contacto");

formContacto.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const email = document.getElementById("email").value;
  const mensaje = document.getElementById("mensaje").value;

  try {
    const res = await fetch("http://localhost:3000/api/contacto", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nombre, email, mensaje }),
    });

    const data = await res.json();
    alert(data.message || "Mensaje enviado correctamente");

    formContacto.reset(); // limpiar formulario
  } catch (error) {
    console.error("Error al enviar el mensaje:", error);
    alert("No se pudo enviar el mensaje");
  }
});