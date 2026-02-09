Eye Tracking con WebGazer

Este proyecto es una prueba básica de seguimiento ocular en navegador usando la librería WebGazer.js.
El sistema muestra un punto rojo en la pantalla que intenta seguir la mirada del usuario utilizando la cámara web.

Requisitos

Navegador moderno (Chrome recomendado)

Cámara web funcional

Visual Studio Code

Extensión Live Server

Cómo ejecutar el proyecto

Abrir la carpeta del proyecto en VS Code

Abrir index.html

Clic derecho → Open with Live Server

Permitir el acceso a la cámara cuando el navegador lo solicite

Presionar el botón:

Iniciar seguimiento ocular

Cómo usar el sistema

Presiona Iniciar seguimiento ocular

Permite el acceso a la cámara

Espera unos segundos mirando la pantalla

Haz clic en distintos lugares mientras miras el cursor

El punto rojo comenzará a seguir la mirada

Notas importantes sobre la cámara

WebGazer depende fuertemente de la detección facial.
Si el punto rojo no se mueve, revisa lo siguiente:

La habitación debe estar bien iluminada

La luz debe estar frente a tu cara, no detrás

Tu rostro debe verse completamente en la cámara

Evita moverte durante los primeros segundos

Mantente relativamente cerca de la cámara

Indicadores visuales

Al iniciar el seguimiento deberías ver:

Video de la cámara en la esquina

Recuadro alrededor del rostro

Puntos verdes de predicción

Punto rojo que sigue la mirada

Si el recuadro no detecta correctamente el rostro, el seguimiento no funcionará.

Librería utilizada

WebGazer se carga desde:

https://webgazer.cs.brown.edu/webgazer.js