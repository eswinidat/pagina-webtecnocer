// Actualiza año en el pie de página
document.getElementById('year').textContent = new Date().getFullYear();

// Rellenar ejemplo en el formulario
function fillExample(){
  document.getElementById('name').value = 'Empresa Demo';
  document.getElementById('email').value = 'cliente@demo.com';
  document.getElementById('phone').value = '945674125';
  document.getElementById('message').value = 'Necesito soporte para la red y backup de servidores.';
  document.getElementById('service').value = 'redes';
}

// Enviar formulario simulado
function submitForm(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();

  if(!name || !email || !phone){
    alert('Por favor completa los campos obligatorios.');
    return false;
  }

  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(()=> toast.classList.remove('show'), 3500);

  document.getElementById('contactForm').reset();
  return false;
}

// Animación al hacer scroll
const observer = new IntersectionObserver(entries=>{
  entries.forEach(ent =>{
    if(ent.isIntersecting) ent.target.classList.add('visible');
  });
},{threshold:0.08});

document.querySelectorAll('.fade-up').forEach(el=>observer.observe(el));
