const canvas = document.getElementById("nn-canvas");

const ctx = canvas.getContext("2d");

const numNeurons = 5;
const neuronRadius = 18;

const activationColors = {
  ReLU: "#ff6666",
  Sigmoid: "#66b3ff",
  Tanh: "#66ff66",
};
const layers = [
  { activation: "ReLU" },
  { activation: "Sigmoid" },
  { activation: "Sigmoid" },
  { activation: "Tanh" },
];

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const layer_spacing = canvas.width / (layers.length + 1);
  const neuron_spacing = canvas.height / (numNeurons + 1);

  const neuron_pos = [];

  //   ctx.beginPath();
  //   ctx.fillStyle = "black";
  //   ctx.arc(layer_spacing, canvas.height * (1 / 3), 20, 0, 2 * Math.PI);
  //   ctx.fill();

  //   ctx.beginPath();
  //   ctx.fillStyle = "black";
  //   ctx.arc(layer_spacing, canvas.height * (2 / 3), 20, 0, 2 * Math.PI);
  //   ctx.fill();
  const inputPos = [
    { x: layer_spacing * 0.25, y: canvas.height * (1 / 3) },
    { x: layer_spacing * 0.25, y: canvas.height * (2 / 3) },
  ];
  inputPos.forEach((n, i) => {
    ctx.fillStyle = "black";
    ctx.font = "14px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Input X" + i, n.x, n.y - neuronRadius - 5);

    ctx.beginPath();
    ctx.arc(n.x, n.y, neuronRadius, 0, 2 * Math.PI);
    ctx.fillStyle = "lightgray";
    ctx.fill();
    ctx.strokeStyle = "black";
    ctx.stroke();
  });

  neuron_pos.push(inputPos);

  for (let i = 0; i < layers.length; i++) {
    let layer = layers[i];

    const x = layer_spacing * (i + 1);
    const pos = [];

    for (let j = 0; j < numNeurons; j++) {
      const y = neuron_spacing * (j + 1);

      pos.push({ x, y });
      ctx.beginPath();
      ctx.fillStyle = activationColors[layer.activation] || "black";
      ctx.arc(x, y, neuronRadius, 0, 2 * Math.PI);
      ctx.fill();
      ctx.strokeStyle = "black";
      ctx.stroke();
    }
    neuron_pos.push(pos);

    ctx.fillStyle = "black";
    ctx.font = "14px Arial";
    ctx.textAlign = "center";
    ctx.fillText(layer.activation, x, neuron_spacing * 0.5);
  }

  for (let i = 0; i < neuron_pos.length - 1; i++) {
    const curr = neuron_pos[i];
    const next = neuron_pos[i + 1];

    curr.forEach((n1) => {
      next.forEach((n2) => {
        ctx.beginPath();
        ctx.moveTo(n1.x, n1.y);
        ctx.lineTo(n2.x, n2.y);
        ctx.strokeStyle = "#999";
        ctx.stroke();
      });
    });

    if (i == neuron_pos.length - 2) {
      ctx.beginPath();
      ctx.fillStyle = "black";
      const outputX = layer_spacing * (layers.length + 0.5);
      const outputY = canvas.height / 2;
      ctx.fillStyle = "black";
      ctx.font = "14px Arial";
      ctx.textAlign = "center";
      ctx.fillText("Y", outputX, outputY - neuronRadius - 5);

      ctx.arc(
        layer_spacing * (layers.length + 0.5),
        canvas.height * (1 / 2),
        20,
        0,
        2 * Math.PI
      );
      ctx.fill();

      next.forEach((n) => {
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(
          layer_spacing * (layers.length + 0.5),
          canvas.height * (1 / 2)
        );
        ctx.stroke();
      });
    }
  }
}

draw();
