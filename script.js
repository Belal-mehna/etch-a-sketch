const container = document.getElementById("container");
const btn = document.getElementById("resize-btn");

container.style.display = "flex";
container.style.flexWrap = "wrap";
container.style.width = "640px";
container.style.height = "640px";
container.style.border = "1px solid #ccc";

function makeGrid(size) {
  container.innerHTML = "";
  const squareSize = container.clientWidth / size;

  for (let i = 0; i < size * size; i++) {
    const box = document.createElement("div");
    box.style.width = squareSize + "px";
    box.style.height = squareSize + "px";
    box.style.boxSizing = "border-box";
    box.style.border = "1px solid #eee";

    box.addEventListener("mouseover", function () {
      box.style.backgroundColor = "black";
    });

    container.appendChild(box);
  }
}

btn.addEventListener("click", function () {
  const answer = prompt("كم حجم الشبكة؟ من 1 إلى 100");
  if (answer === null) {
    return;
  }

  const trimmed = answer.trim();
  const size = Number(trimmed);

  if (trimmed === "" || !Number.isInteger(size) || size < 1 || size > 100) {
    alert("أدخل رقماً صحيحاً بين 1 و 100");
    return;
  }

  makeGrid(size);
});

makeGrid(16);