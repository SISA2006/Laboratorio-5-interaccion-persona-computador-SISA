const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", async () => {

  // Punto rojo que seguirá la mirada
  const gazeDot = document.createElement("div");
  gazeDot.style.position = "fixed";
  gazeDot.style.width = "15px";
  gazeDot.style.height = "15px";
  gazeDot.style.background = "red";
  gazeDot.style.borderRadius = "50%";
  gazeDot.style.zIndex = "9999";
  document.body.appendChild(gazeDot);

  // Listener de mirada
  webgazer.setGazeListener(function(data) {
    if (data) {
      gazeDot.style.left = data.x + "px";
      gazeDot.style.top = data.y + "px";
    }
  });

  // Inicia WebGazer
  await webgazer.begin();

  // Ajuste del tamaño del video
  webgazer.setVideoElementCanvasSize(640, 480);

  // Elementos visuales de depuración
  webgazer.showVideo(true);
  webgazer.showFaceOverlay(true);
  webgazer.showPredictionPoints(true);

  startBtn.style.display = "none";
});
