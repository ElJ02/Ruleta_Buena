let isSpinning = false;

export const girar = (setCategoria) => {
  console.log("🎡 Iniciando giro...");

  const wheel = document.getElementById("wheel");
  const spinBtn = document.getElementById("spinBtn");

  if (isSpinning) return;
  isSpinning = true;
  spinBtn.disabled = true;

  // Ajustes de giro
  const totalSpins = 5 * 360; 
  const randomExtra = Math.floor(Math.random() * 360); 
  const finalRotation = totalSpins + randomExtra;
  const duration = 5000; // 5 segundos es suficiente

  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  let start = null;

  const animate = (timestamp) => {
    if (!start) start = timestamp;
    const elapsed = timestamp - start;
    const progress = Math.min(elapsed / duration, 1);
    
    // Animación suave
    const currentRotation = easeOutCubic(progress) * finalRotation;
    wheel.style.transform = `rotate(${currentRotation}deg)`;

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      isSpinning = false;
      spinBtn.disabled = false;

      // --- CORRECCIÓN MATEMÁTICA PARA 4 SECCIONES ---
      const actualDeg = currentRotation % 360;
      
      // Dividimos por 90 porque 360 / 4 secciones = 90 grados
      // El +45 es para compensar el offset si la flecha está al medio de la sección
      const index = Math.floor((360 - actualDeg + 45) / 90) % 4;

      console.log("Cayó en el índice:", index);
      setCategoria(index); // Esto activará el useQuery en Ruleta.jsx
    }
  };

  requestAnimationFrame(animate);
};