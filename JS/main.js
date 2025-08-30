// ---- Primer canvas: cuadrado rojo centrado ----
var canvas1 = document.getElementById("canvas1");
var ctx1 = canvas1.getContext("2d");

// Dimensiones del cuadrado
var squareSize = 100;

// Calcular coordenadas para centrar
var x = (canvas1.width - squareSize) / 2;
var y = (canvas1.height - squareSize) / 2;

// Dibujar cuadrado centrado
ctx1.fillStyle = "green";
ctx1.fillRect(x, y, squareSize, squareSize);




// ---- Segundo canvas: Ejemplo de forma rectangular
function Eje2() {
  const canvas = document.getElementById("canvas2");
  if (canvas.getContext) {
    const ctx2 = canvas.getContext("2d");

    ctx2.fillStyle = "green";
    ctx2.fillRect(25, 25, 100, 100);
    ctx2.clearRect(45, 45, 60, 60);
    ctx2.strokeStyle = "green";
    ctx2.strokeRect(50, 50, 50, 50);
  }
}
// Ejecutar la función
Eje2();

// ---- Tercer canvas: Dibujar un triángulo
function Eje3() {
  const canvas = document.getElementById("canvas3");
  if (canvas.getContext) {
    const ctx3 = canvas.getContext("2d");

    ctx3.fillStyle = "green";
    ctx3.beginPath();
    ctx3.moveTo(75, 50);
    ctx3.lineTo(100, 75);
    ctx3.lineTo(100, 25);
    ctx3.fill();
  }
}
// Ejecutar la función
Eje3();

// ---- Cuarto canvas: Mover la pluma
function Eje4() {
  const canvas = document.getElementById("canvas4");
  if (canvas.getContext) {
    const ctx4 = canvas.getContext("2d"); 

    ctx4.strokeStyle = "green";
    ctx4.beginPath();
    ctx4.arc(75, 75, 50, 0, Math.PI * 2, true); // Círculo externo
    ctx4.moveTo(110, 75);
    ctx4.arc(75, 75, 35, 0, Math.PI, false); // Boca (en el sentido de las agujas del reloj)
    ctx4.moveTo(65, 65);
    ctx4.arc(60, 65, 5, 0, Math.PI * 2, true); // Ojo izquierdo
    ctx4.moveTo(95, 65);
    ctx4.arc(90, 65, 5, 0, Math.PI * 2, true); // Ojo derecho
    ctx4.stroke();
  }
}
// Ejecutar la función
Eje4();

// ---- Quinto canvas: Lineas
function Eje5() {
  const canvas = document.getElementById("canvas5");
  if (canvas.getContext) {
    const ctx5 = canvas.getContext("2d");

    // Triángulo relleno
    ctx5.fillStyle = "green";
    ctx5.beginPath();
    ctx5.moveTo(25, 25);
    ctx5.lineTo(105, 25);
    ctx5.lineTo(25, 105);
    ctx5.fill();

    // Triángulo contorneado
    ctx5.strokeStyle = "green";
    ctx5.beginPath();
    ctx5.moveTo(125, 125);
    ctx5.lineTo(125, 45);
    ctx5.lineTo(45, 125);
    ctx5.closePath();
    ctx5.stroke();
  }
}
// Ejecutar la función
Eje5();

// ---- Sexto canvas: Arcos
function Eje6() {
  const canvas = document.getElementById("canvas6");
  if (canvas.getContext) {
    const ctx6 = canvas.getContext("2d");

    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 3; j++) {
        ctx6.beginPath();
        const x = 25 + j * 50; // Coordenada x
        const y = 25 + i * 50; // Coordenada y
        const radius = 20; // Radio del Arco
        const startAngle = 0; // Punto inicial del Círculo
        const endAngle = Math.PI + (Math.PI * j) / 2; // Punto final del Círculo
        const counterclockwise = i % 2 !== 0; // En el sentido de las agujas del reloj o en sentido contrario

        ctx6.arc(x, y, radius, startAngle, endAngle, counterclockwise);

        if (i > 1) {
          ctx6.fillStyle = "green";
          ctx6.fill();
        } else {
          ctx6.strokeStyle = "green";
          ctx6.stroke();
        }
      }
    }
  }
}
// Ejecutar la función
Eje6();

// ---- Septimo canvas: Curvas cuadráticas de Bézier
function Eje7() {
  const canvas = document.getElementById("canvas7");
  if (canvas.getContext) {
    const ctx7 = canvas.getContext("2d");

    // Ejemplo de curvas cuadráticas
    ctx7.strokeStyle = "green";
    ctx7.beginPath();
    ctx7.moveTo(75, 25);
    ctx7.quadraticCurveTo(25, 25, 25, 62.5);
    ctx7.quadraticCurveTo(25, 100, 50, 100);
    ctx7.quadraticCurveTo(50, 120, 30, 125);
    ctx7.quadraticCurveTo(60, 120, 65, 100);
    ctx7.quadraticCurveTo(125, 100, 125, 62.5);
    ctx7.quadraticCurveTo(125, 25, 75, 25);
    ctx7.stroke();
  }
}
// Ejecutar la función
Eje7();

// ---- Octavo canvas: Curvas cúbicas de Bézier
function Eje8() {
  const canvas = document.getElementById("canvas8");
  if (canvas.getContext) {
    const ctx8 = canvas.getContext("2d");

    // Ejemplo de curvas cúbicas
    ctx8.fillStyle = "green";
    ctx8.beginPath();
    ctx8.moveTo(75, 40);
    ctx8.bezierCurveTo(75, 37, 70, 25, 50, 25);
    ctx8.bezierCurveTo(20, 25, 20, 62.5, 20, 62.5);
    ctx8.bezierCurveTo(20, 80, 40, 102, 75, 120);
    ctx8.bezierCurveTo(110, 102, 130, 80, 130, 62.5);
    ctx8.bezierCurveTo(130, 62.5, 130, 25, 100, 25);
    ctx8.bezierCurveTo(85, 25, 75, 37, 75, 40);
    ctx8.fill();
  }
}
// Ejecutar la función
Eje8();

// ---- Noveno canvas: Hacer combinaciones
function Eje9() {
  const canvas = document.getElementById("canvas9");
  if (canvas.getContext) {
    const ctx = canvas.getContext("2d");

    roundedRect(ctx, 12, 12, 150, 150, 15);
    roundedRect(ctx, 19, 19, 150, 150, 9);
    roundedRect(ctx, 53, 53, 49, 33, 10);
    roundedRect(ctx, 53, 119, 49, 16, 6);
    roundedRect(ctx, 135, 53, 49, 33, 10);
    roundedRect(ctx, 135, 119, 25, 49, 10);

    ctx.fillStyle = "green";
    ctx.beginPath();
    ctx.arc(37, 37, 13, Math.PI / 7, -Math.PI / 7, false);
    ctx.lineTo(31, 37);
    ctx.fill();

    for (let i = 0; i < 8; i++) {
      ctx.fillRect(51 + i * 16, 35, 4, 4);
    }

    for (i = 0; i < 6; i++) {
      ctx.fillRect(115, 51 + i * 16, 4, 4);
    }

    for (i = 0; i < 8; i++) {
      ctx.fillRect(51 + i * 16, 99, 4, 4);
    }

    ctx.beginPath();
    ctx.moveTo(83, 116);
    ctx.lineTo(83, 102);
    ctx.bezierCurveTo(83, 94, 89, 88, 97, 88);
    ctx.bezierCurveTo(105, 88, 111, 94, 111, 102);
    ctx.lineTo(111, 116);
    ctx.lineTo(106.333, 111.333);
    ctx.lineTo(101.666, 116);
    ctx.lineTo(97, 111.333);
    ctx.lineTo(92.333, 116);
    ctx.lineTo(87.666, 111.333);
    ctx.lineTo(83, 116);
    ctx.fill();

    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.moveTo(91, 96);
    ctx.bezierCurveTo(88, 96, 87, 99, 87, 101);
    ctx.bezierCurveTo(87, 103, 88, 106, 91, 106);
    ctx.bezierCurveTo(94, 106, 95, 103, 95, 101);
    ctx.bezierCurveTo(95, 99, 94, 96, 91, 96);
    ctx.moveTo(103, 96);
    ctx.bezierCurveTo(100, 96, 99, 99, 99, 101);
    ctx.bezierCurveTo(99, 103, 100, 106, 103, 106);
    ctx.bezierCurveTo(106, 106, 107, 103, 107, 101);
    ctx.bezierCurveTo(107, 99, 106, 96, 103, 96);
    ctx.fill();

    ctx.fillStyle = "black";
    ctx.beginPath();
    ctx.arc(101, 102, 2, 0, Math.PI * 2, true);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(89, 102, 2, 0, Math.PI * 2, true);
    ctx.fill();
  }
}

// Una función auxiliar para dibujar un rectángulo con esquinas redondeadas.

function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x, y + radius);
  ctx.arcTo(x, y + height, x + radius, y + height, radius);
  ctx.arcTo(x + width, y + height, x + width, y + height - radius, radius);
  ctx.arcTo(x + width, y, x + width - radius, y, radius);
  ctx.arcTo(x, y, x, y + radius, radius);
  ctx.stroke();
}
// Ejecutar la función
Eje9();

// ---- Decimo canvas: Ejemplo de Path2D
function Eje10() {
  const canvas = document.getElementById("canvas10");
  if (canvas.getContext) {
    const ctx10 = canvas.getContext("2d");

    const rectangle = new Path2D();
    rectangle.rect(10, 10, 50, 50);

    const circle = new Path2D();
    circle.arc(100, 35, 25, 0, 2 * Math.PI);
    
    ctx10.strokeStyle = "green";
    ctx10.stroke(rectangle);
    ctx10.fillStyle = "green";
    ctx10.fill(circle);
  }
}
// Ejecutar la función
Eje10();
