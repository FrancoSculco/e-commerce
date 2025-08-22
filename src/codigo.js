// Abrir el modal y cargar contenido

const modal = document.querySelector('#modal');
const productos = document.querySelectorAll('.producto');
const modelosContainer = document.querySelector('.modelosContainer');

let productosInfo = {};
let carrito = [];

fetch('modelos.json')
  .then(res => res.json())
  .then(data => {
    productosInfo = data;
    console.log('Productos cargados:', productosInfo);
  })
  .catch(err => {
    console.error('Error al cargar productos:', err);
  });

productos.forEach(producto => {
  producto.addEventListener('click', () => {
    const categoria = producto.querySelector('p').textContent;
    const modelos = productosInfo[categoria];

    modelosContainer.innerHTML = ''; // Limpiar el contenido del modal

    if (modelos) {
      modelos.forEach(modelo => {
        const tarjeta = document.createElement('div');
        tarjeta.classList.add('tarjetaModelo');

        tarjeta.innerHTML = `
          <img src="${modelo.imagen}" alt="${modelo.nombre}" style="width:100%; border-radius:8px;">
          <h3>${modelo.nombre}</h3>
          <p>${modelo.precio}</p>
          <button class="AlCarrito">Agregar al carrito</button>
        `;

        tarjeta.querySelector('.AlCarrito').addEventListener('click', () => {
          carrito.push(modelo); // Agrega el modelo al array carrito
          actualizarCarritoUI(); // Actualiza el modal carrito para mostrar productos
          carritoContainer.showModal(); // Abre el modal carrito
        });

        modelosContainer.appendChild(tarjeta);
      });

      modal.showModal();
    }
  });
});

//Abrir el carrito

// Abrir el modal carrito cuando se hace click en el símbolo del carrito
const carritoSimbolo = document.querySelector('.carrito');
const carritoContainer = document.querySelector('.carritoContainer');
const totalPrecio = document.querySelector('.total');

carritoSimbolo.addEventListener('click', () => {
  actualizarCarritoUI(); // Actualiza la UI cada vez que se abre
  carritoContainer.showModal();
});

// Función para mostrar los productos agregados en el modal carrito
function actualizarCarritoUI() {
  const productosEnCarrito = carritoContainer.querySelector('.productosEnCarrito');
  productosEnCarrito.innerHTML = ''; // Limpiar contenido previo

  if (carrito.length === 0) {
    productosEnCarrito.innerHTML = '<p>El carrito está vacío.</p>';
    totalPrecio.innerHTML = '<span><b>Total:</b></span>'
    return;
  }

  carrito.forEach(item => {
    const itemCarrito = document.createElement('div');
    itemCarrito.classList.add('itemCarrito');

    itemCarrito.innerHTML = `
      <img src="${item.imagen}" alt="${item.nombre}">
      <div>
        <span><b>Nombre: </b>${item.nombre}</span>
        <span><b>Precio: </b>${item.precio}</span>
      </div>
      <button class="eliminarItem">Remover del Carrito</button>
    `;

    itemCarrito.querySelector('.eliminarItem').addEventListener('click', () => {
      // Buscar el índice del producto
      const index = carrito.indexOf(item);
      if (index !== -1) {
        carrito.splice(index, 1); // Eliminar el producto del array
      }
      actualizarCarritoUI(); // Refrescar la UI
    });

    productosEnCarrito.appendChild(itemCarrito);
  });

  let sumaTotal = 0;
  for (let i = 0; i < carrito.length; i++) {
    sumaTotal += Number(carrito[i].precio); // suma precios como número
  }

  totalPrecio.innerHTML = `
    <span><b>Total:</b> $${sumaTotal}</span>
    <button id='btnFinCompra'>Finalizar Compra</button>
  `;

  totalPrecio.querySelector('#btnFinCompra').addEventListener('click', () => {
    alert(`
      ¡Compra Finalizada Exitosamente!
      Importe Total: ${sumaTotal}  
    `);

    productosEnCarrito.innerHTML = '<p>El carrito está vacío.</p>';
    totalPrecio.innerHTML = '';
  })
};

//Validar el Formulario

const form = document.querySelector('.forms');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const nombre = document.getElementById('inputNombre');
  const email = document.getElementById('inputEmail');
  const contraseña = document.getElementById('inputContraseña');
  const numero = document.getElementById('inputNumero');

  form.querySelectorAll('.error').forEach(s => s.textContent = '');

  let valido = true;

  if (nombre.value.trim().length < 3) {
    nombre.parentElement.nextElementSibling.textContent = 'El nombre debe tener al menos 3 caracteres';
    valido = false;
  }

  if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) {
    email.parentElement.nextElementSibling.textContent = 'Ingrese un email válido';
    valido = false;
  }

  // Contraseña
  if (contraseña.value.length < 6) {
    contraseña.parentElement.nextElementSibling.textContent = 'La contraseña debe tener al menos 6 caracteres';
    valido = false;
  }

  // Teléfono (8-15 dígitos)
  if (!/^\d{8,15}$/.test(numero.value.trim())) {
    numero.parentElement.nextElementSibling.textContent = 'Ingrese un número válido (8-15 dígitos)';
    valido = false;
  }

  if (valido) return alert(`¡Se ha regitrado correctamente, ${nombre.value}!`)
});