const botones = document.querySelectorAll(".btn");
const carritoBtn = document.getElementById("carrito-btn");
const carrito = document.getElementById("carrito");
const carritoLista = document.getElementById("carrito-lista");
const totalEl = document.getElementById("carrito-total");
const pedidoHidden = document.getElementById("pedido-hidden");

let carritoItems = [];
let total = 0;

// Abrir/cerrar carrito
carritoBtn.addEventListener("click", () => {
  carrito.classList.toggle("open");
});

// Agregar productos
botones.forEach(boton => {
  boton.addEventListener("click", e => {
    const card = e.target.closest(".card");
    const nombre = card.querySelector("h3").textContent;
    const precio = parseFloat(card.querySelector(".price").textContent.replace("$",""));

    carritoItems.push({ nombre, precio });

    const li = document.createElement("li");
    li.textContent = `${nombre} - $${precio.toFixed(2)}`;
    carritoLista.appendChild(li);

    total += precio;
    totalEl.textContent = `$${total.toFixed(2)}`;

    // Guardar carrito en campo oculto
    pedidoHidden.value = JSON.stringify(carritoItems);
  });
});
const btnWhatsapp = document.getElementById("enviar-whatsapp");

btnWhatsapp.addEventListener("click", () => {
  const nombre = document.getElementById("nombre").value;
  const apellidos = document.getElementById("apellidos").value;
  const correo = document.getElementById("correo").value;

  // Aquí podrías agregar los productos del carrito también
  const productos = carritoItems.map(p => `${p.nombre} ($${p.precio})`).join(', ');
  carritoBtn.addEventListener("click", () => {
  carrito.classList.toggle("open");
});

  const mensaje = `Nuevo pedido:\nNombre: ${nombre} ${apellidos}\nCorreo: ${correo}\nProductos: ${productos}`;

  // Número de WhatsApp del dueño (incluye código de país, sin +)
  const numero = "+503 7826-6165"; 
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

  window.open(url, "_blank");
});