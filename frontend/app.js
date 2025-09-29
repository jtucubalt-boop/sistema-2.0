// BLOQUE DE LOGIN
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const usuario = document.getElementById('usuario').value;
      const clave = document.getElementById('clave').value;

      const res = await fetch('/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuario, clave })
      });

      if (res.ok) {
        window.location.href = 'dashboard.html';
      } else {
        document.getElementById('login-error').textContent = 'Usuario o contraseña incorrectos';
      }
    });
  }
});

// BLOQUE DE DASHBOARD
document.addEventListener('DOMContentLoaded', () => {
  const bienvenida = document.getElementById('bienvenida');
  const formulario = document.getElementById('formulario');
  const tablaBody = document.getElementById('tabla-body');
  const logoutBtn = document.getElementById('logout');
  const exportarBtn = document.getElementById('exportar-pdf');
  const imprimirBtn = document.getElementById('imprimir-pagina');
if (imprimirBtn) {
  imprimirBtn.addEventListener('click', () => {
    window.print();
  });
}


  if (bienvenida) {
    fetch('/usuario-logueado')
      .then(res => {
        if (!res.ok) throw new Error('No autorizado');
        return res.text();
      })
      .then(usuario => {
        bienvenida.textContent = `Sesión activa: ${usuario}`;
        cargarComputadoras();
      })
      .catch(() => window.location.href = 'login.html');
  }

  async function cargarComputadoras() {
    const res = await fetch('/computadoras');
    const data = await res.json();
    tablaBody.innerHTML = '';
    data.forEach(comp => {
      const fila = document.createElement('tr');
      fila.innerHTML = `
        <td>${comp.nombre}</td>
        <td>${comp.marca}</td>
        <td>${comp.almacenamiento} GB</td>
        <td>${comp.ram} GB</td>
        <td>${comp.descripcion}</td>
        <td>${comp.estado}</td>
        <td>${new Date(comp.fecha).toLocaleString()}</td>
        <td>
          <button onclick="editar(${comp.id})">✏️</button>
          <button onclick="eliminar(${comp.id})">🗑️</button>
        </td>
      `;
      tablaBody.appendChild(fila);
    });
  }

  if (formulario) {
    formulario.addEventListener('submit', async (e) => {
      e.preventDefault();
      const compu = {
        nombre: document.getElementById('nombre').value,
        marca: document.getElementById('marca').value,
        almacenamiento: document.getElementById('almacenamiento').value,
        ram: document.getElementById('ram').value,
        descripcion: document.getElementById('descripcion').value,
        estado: document.getElementById('estado').value
      };
      const id = document.getElementById('id').value;
      const url = id ? `/computadoras/${id}` : '/computadoras';
      const method = id ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(compu)
      });

      if (res.ok) {
        formulario.reset();
        document.getElementById('id').value = '';
        cargarComputadoras();
      } else {
        alert('Error al guardar');
      }
    });
  }

  window.eliminar = async (id) => {
    if (confirm('¿Eliminar esta computadora?')) {
      await fetch(`/computadoras/${id}`, { method: 'DELETE' });
      cargarComputadoras();
    }
  };

  window.editar = async (id) => {
    const res = await fetch('/computadoras');
    const data = await res.json();
    const comp = data.find(c => c.id === id);
    document.getElementById('id').value = comp.id;
    document.getElementById('nombre').value = comp.nombre;
    document.getElementById('marca').value = comp.marca;
    document.getElementById('almacenamiento').value = comp.almacenamiento;
    document.getElementById('ram').value = comp.ram;
    document.getElementById('descripcion').value = comp.descripcion;
    document.getElementById('estado').value = comp.estado;
  };

  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      await fetch('/logout', { method: 'POST' });
      window.location.href = 'login.html';
    });
  }

  if (exportarBtn) {
    exportarBtn.addEventListener('click', () => {
      const doc = new window.jspdf.jsPDF();
      doc.text('Inventario de Computadoras', 10, 10);
      let y = 20;
      [...tablaBody.children].forEach(row => {
        const texto = [...row.children].map(cell => cell.textContent).join(' | ');
        doc.text(texto, 10, y);
        y += 10;
      });
      doc.save('inventario.pdf');
    });
  }
});
