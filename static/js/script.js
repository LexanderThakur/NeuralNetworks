// Sync sliders with text
const noiseSlider = document.getElementById("noise");
const noiseValue = document.getElementById("noise-value");
noiseSlider.oninput = () => {
  noiseValue.textContent = noiseSlider.value;
  load();
};

const samplesSlider = document.getElementById("samples");
const samplesValue = document.getElementById("samples-value");
samplesSlider.oninput = () => {
  samplesValue.textContent = samplesSlider.value;
  load();
};

// Hidden layers logic
const layersContainer = document.getElementById("layers-container");
const addLayerBtn = document.getElementById("add-layer");
const removeLayerBtn = document.getElementById("remove-layer");

let layerCount = 0;
function createLayerElement(index, fun) {
  const div = document.createElement("div");
  div.className = "layer-row border rounded p-2";
  div.innerHTML = `
    <label>Layer ${index + 1}: ${fun}</label>
  `;
  return div;
}

addLayerBtn.addEventListener("click", () => {
  const newLayer = createLayerElement(
    layerCount,
    document.querySelector(".fun").value
  );
  layersContainer.appendChild(newLayer);
  layerCount++;
  layers.push({ activation: document.querySelector(".fun").value });
  draw();
});

removeLayerBtn.addEventListener("click", () => {
  if (layerCount > 0) {
    layersContainer.removeChild(layersContainer.lastChild);
    layerCount--;
    layers.pop();
    draw();
  }
});
let X = [];
let Y = [];
let colors = [];
const plotDiv = document.getElementById("output-plot");
// Placeholder Plotly graph
async function load() {
  try {
    const response = await fetch("/generate/circles", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        noise: document.querySelector("#noise").value,
        n_s: document.querySelector("#samples").value,
        dataset: document.querySelector("#dataset-type").value,
      }),
    });

    const result = await response.json();
    X = result.X.map((p) => p[0]);
    Y = result.X.map((p) => p[1]);
    colors = result.y;
    await Plotly.react(
      "output-plot",
      [
        {
          x: X,
          y: Y,
          mode: "markers",
          type: "scatter",
          marker: { color: colors, colorscale: "Viridis" },
        },
      ],
      {
        margin: { l: 40, r: 20, t: 30, b: 40 },
        autosize: true,
      },
      {
        displayModeBar: true,
        displaylogo: false,
        responsive: true,
      }
    );
  } catch (err) {
    alert(err || "Network error");
  }
}
load();
