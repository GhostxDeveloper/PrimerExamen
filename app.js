document.getElementById("materias").onclick = () => {
  document.getElementById("contenido").innerHTML = `
    <ul>
      <li>matematicas</li>
      <li>fisica</li>
      <li>quimica</li>
      <li>programacion</li>
    </ul>`;
};

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}
