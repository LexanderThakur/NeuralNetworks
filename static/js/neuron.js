///////

const canvas = document.getElementById("nn-canvas");
const ctx = canvas.getContext("2d");

const activationColors = {
  ReLU: "#ff6666",
  Sigmoid: "#66b3ff",
  Tanh: "#66ff66",
};

// Example dynamic layers
let layers = [
  { activation: "ReLU" },
  { activation: "Sigmoid" },
  { activation: "Tanh" },
];

const numNeurons = 5;
const neuronRadius = 15;

function drawNetwork() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const layerSpacing = canvas.width / (layers.length + 1);
  const neuronSpacing = canvas.height / (numNeurons + 1);

  // Store neuron positions for drawing connections
  const layerPositions = [];

  // Draw neurons
  layers.forEach((layer, i) => {
    const x = layerSpacing * (i + 1);
    const positions = [];

    for (let j = 0; j < numNeurons; j++) {
      const y = neuronSpacing * (j + 1);
      positions.push({ x, y });

      ctx.beginPath();
      ctx.arc(x, y, neuronRadius, 0, 2 * Math.PI);
      ctx.fillStyle = activationColors[layer.activation] || "#ccc";
      ctx.fill();
      ctx.strokeStyle = "#333";
      ctx.stroke();
    }

    // Draw activation label above layer
    ctx.fillStyle = "#000";
    ctx.font = "14px Arial";
    ctx.textAlign = "center";
    ctx.fillText(layer.activation, x, neuronSpacing * 0.5);

    layerPositions.push(positions);
  });

  // Draw connections
  for (let i = 0; i < layerPositions.length - 1; i++) {
    const currentLayer = layerPositions[i];
    const nextLayer = layerPositions[i + 1];

    currentLayer.forEach((n1) => {
      nextLayer.forEach((n2) => {
        ctx.beginPath();
        ctx.moveTo(n1.x, n1.y);
        ctx.lineTo(n2.x, n2.y);
        ctx.strokeStyle = "#999";
        ctx.stroke();
      });
    });
  }
}

// Initial draw
drawNetwork();
