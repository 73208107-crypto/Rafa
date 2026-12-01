// ==================================================
// CARRITO DE COMPRAS SIMPLE - RAFA
// ==================================================

// 1. Cargamos el carrito guardado en el navegador (si no hay nada, empieza vacío)
let carrito = JSON.parse(localStorage.getItem('carritoRafa')) || [];

// 2. Guardar el carrito en localStorage para no perderlo al cambiar de página
function guardarCarrito() {
  localStorage.setItem('carritoRafa', JSON.stringify(carrito));
}

// 3. Abrir o cerrar el panel lateral del carrito
function abrirCerrarCarrito() {
  const panel = document.getElementById('carrito-panel');
  const fondo = document.getElementById('carrito-fondo');
  panel.classList.toggle('abierto');
  fondo.classList.toggle('abierto');
}

// 4. Mostrar notificación Toast de Bootstrap al agregar un producto
function mostrarToast(nombreProducto) {
  const toastElemento = document.getElementById('toast-carrito');
  const toastMensaje = document.getElementById('toast-carrito-mensaje');

  if (!toastElemento || !toastMensaje || typeof bootstrap === 'undefined') return;

  toastMensaje.textContent = `Se agregó "${nombreProducto}" al carrito.`;
  const toast = bootstrap.Toast.getOrCreateInstance(toastElemento, { delay: 2500 });
  toast.show();
}

// 5. Agregar un producto al carrito
function agregarAlCarrito(nombre, precio) {
  // Buscamos si el producto ya existe en el carrito
  const producto = carrito.find((item) => item.nombre === nombre);

  if (producto) {
    producto.cantidad += 1;
  } else {
    carrito.push({ nombre: nombre, precio: precio, cantidad: 1 });
  }

  guardarCarrito();
  mostrarCarrito();
  mostrarToast(nombre);
}

// 6. Sumar o restar cantidad de un producto
function cambiarCantidad(indice, cambio) {
  carrito[indice].cantidad += cambio;

  // Si llega a 0, lo quitamos del carrito
  if (carrito[indice].cantidad <= 0) {
    carrito.splice(indice, 1);
  }

  guardarCarrito();
  mostrarCarrito();
}

// 7. Eliminar un producto del carrito
function eliminarDelCarrito(indice) {
  carrito.splice(indice, 1);
  guardarCarrito();
  mostrarCarrito();
}

// 8. Vaciar todo el carrito
function vaciarCarrito() {
  carrito = [];
  guardarCarrito();
  mostrarCarrito();
}

// 9. Mostrar los productos, el contador y el total en pantalla
function mostrarCarrito() {
  const lista = document.getElementById('carrito-lista');
  const totalTexto = document.getElementById('carrito-total');
  const contador = document.getElementById('carrito-contador');

  let cantidadTotal = 0;
  let precioTotal = 0;

  // Si el carrito está vacío
  if (carrito.length === 0) {
    lista.innerHTML = `
      <div class="carrito-vacio">
        <p>Tu carrito está vacío.</p>
        <a class="boton" href="tienda.html">Ver productos</a>
      </div>
    `;
    totalTexto.textContent = 'S/ 0.00';
    contador.textContent = '0';
    return;
  }

  // Recorremos el carrito y armamos el HTML de cada producto
  let html = '';
  carrito.forEach((item, indice) => {
    const subtotal = item.precio * item.cantidad;
    cantidadTotal += item.cantidad;
    precioTotal += subtotal;

    html += `
      <div class="carrito-item">
        <div>
          <strong>${item.nombre}</strong>
          <p class="carrito-precio">S/ ${item.precio.toFixed(2)} x ${item.cantidad} = S/ ${subtotal.toFixed(2)}</p>
        </div>
        <div class="carrito-controles">
          <button type="button" onclick="cambiarCantidad(${indice}, -1)">-</button>
          <span>${item.cantidad}</span>
          <button type="button" onclick="cambiarCantidad(${indice}, 1)">+</button>
          <button type="button" class="btn-eliminar" onclick="eliminarDelCarrito(${indice})">Eliminar</button>
        </div>
      </div>
    `;
  });

  lista.innerHTML = html;
  totalTexto.textContent = 'S/ ' + precioTotal.toFixed(2);
  contador.textContent = cantidadTotal;
}

// 10. Finalizar pedido y enviar resumen por WhatsApp
function finalizarCompra() {
  if (carrito.length === 0) {
    alert('Tu carrito está vacío. Agrega algún producto primero.');
    return;
  }

  let mensaje = 'Hola, quisiera pedir los siguientes productos:\n';
  let total = 0;

  carrito.forEach((item) => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;
    mensaje += `- ${item.nombre} (x${item.cantidad}): S/ ${subtotal.toFixed(2)}\n`;
  });

  mensaje += `\nTotal estimado: S/ ${total.toFixed(2)}`;

  const url = 'https://wa.me/51973669638?text=' + encodeURIComponent(mensaje);
  window.open(url, '_blank');

  vaciarCarrito();
  abrirCerrarCarrito();
}

// 11. Al cargar la página, dibujamos el carrito guardado
document.addEventListener('DOMContentLoaded', mostrarCarrito);
