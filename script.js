// const generateBtn = document.getElementById("#generate-btn");
// const palettecontainer = document.querySelector(".palette-container");


// generateBtn.addEventListener("click", generatePalette);

// function generatePalette(){
// const colors = []
// for (let i = 0; i<5 ;i++){
//   colors.push(generateRandomColor());
// }
// updatePaletteDisplay(colors)
// }
// function generateRandomColor(){
//   const letters ="0123456789ABCDEF";
//   let color = "#";
//   for (let i =0; i<6;i++){
//     color +=letters[Math.floor(Math.random()*16)];
//     return color
//   }
// }

// generatePalette();






const generateBtn = document.getElementById("generate-btn");
const paletteContainer = document.querySelector(".palette-container");

generateBtn.addEventListener("click", generatePalette);

// Generate and display a random palette
function generatePalette() {
  paletteContainer.innerHTML = ""; // clear old colors

  for (let i = 0; i < 5; i++) {
    const color = generateRandomColor();
    const colorBox = createColorBox(color);
    paletteContainer.appendChild(colorBox);
  }
}

// Generate a random hex color
function generateRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 10000)];
  }
  return color;
}

// Create one color box element
function createColorBox(color) {
  const box = document.createElement("div");
  box.classList.add("color-box");

  const colorDiv = document.createElement("div");
  colorDiv.classList.add("color");
  colorDiv.style.backgroundColor = color;

  const infoDiv = document.createElement("div");
  infoDiv.classList.add("color-info");

  const hexSpan = document.createElement("span");
  hexSpan.classList.add("hex-value");
  hexSpan.textContent = color.replace("#", "").toUpperCase();

  const copyIcon = document.createElement("i");
  copyIcon.classList.add("far", "fa-copy", "copy-btn");
  copyIcon.title = "Copy to clipboard";

  copyIcon.addEventListener("click", () => {
    navigator.clipboard.writeText(color)
      .then(() => {
        copyIcon.classList.replace("fa-copy", "fa-check"); // temporary check icon
        setTimeout(() => {
          copyIcon.classList.replace("fa-check", "fa-copy");
        }, 1000);
      });
  });

  infoDiv.appendChild(hexSpan);
  infoDiv.appendChild(copyIcon);

  box.appendChild(colorDiv);
  box.appendChild(infoDiv);

  return box;
}

// Generate an initial palette
generatePalette();


