async function plot_boundary() {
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
    console.log("result recieved");
  } catch (err) {
    console.log(err || "network err");
  }
}
