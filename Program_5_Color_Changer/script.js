const colors = [
  { name: "Light Blue", value: "#add8e6" },
  { name: "Light Green", value: "#90ee90" },
  { name: "Light Pink", value: "#ffb6c1" },
  { name: "Lavender", value: "#e6e6fa" },
  { name: "Light Yellow", value: "#ffffe0" }
];
let colorIndex = 0;

const button = document.getElementById("change-btn");
const colorName = document.getElementById("color-name");

button.addEventListener("click", () => {
  const selectedColor = colors[colorIndex];
  document.body.style.backgroundColor = selectedColor.value;
  colorName.textContent = selectedColor.name;
  colorIndex = (colorIndex + 1) % colors.length;
});
