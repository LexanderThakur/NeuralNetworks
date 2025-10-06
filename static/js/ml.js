async function plot_boundary() {
  const overlay = document.getElementById("loading-overlay");
  overlay.style.display = "flex"; // show loading
  try {
    const response = await fetch("/boundry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        X1: X,
        X2: Y,
        y: colors,
      }),
    });

    const result = await response.json();

    const fig = result.fig;
    const layout = {
      margin: { l: 40, r: 20, t: 30, b: 40 },
      autosize: true,
    };
    const config = {
      displayModeBar: true,
      displaylogo: false,
      responsive: true,
    };
    Plotly.react("output-plot", fig.data, layout, config);
    // Plotly.newPlot("output-plot", fig.data, fig.layout);
    console.log("result recieved");
  } catch (err) {
    console.log("network err");
  } finally {
    overlay.style.display = "none"; // hide loading
  }
}
