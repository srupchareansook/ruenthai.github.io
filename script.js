fetch("data/hours.json")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("hours");
    container.innerHTML = Object.entries(data)
      .map(([day, time]) => `<p><strong>${day}:</strong> ${time}</p>`)
      .join("");
  });
