// Espera a que el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  // Selecciona todos los enlaces del nav que sean anclas internas
  const links = document.querySelectorAll('nav a[href^="#"]');

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault(); // evita el salto instantáneo

      const targetID = link.getAttribute('href').substring(1); // elimina '#'
      const targetSection = document.getElementById(targetID);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});
