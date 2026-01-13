const btn = document.getElementById("btn");
const flower = document.getElementById("flower");

let alive = false;

btn.addEventListener("click", () => {
  if (!alive) {
    // 🌱 рождение
    flower.className = "";
    flower.classList.add("born");
    alive = true;

    // 💀 умирает через 3 сек
    setTimeout(() => {
      flower.className = "";
      flower.classList.add("die");
      alive = false;
    }, 3000);
  }
});

// 🌸 расцвет при касании кнопки
btn.addEventListener("mouseenter", () => {
  if (alive) flower.classList.add("bloom");
});

btn.addEventListener("mouseleave", () => {
  flower.classList.remove("bloom");
});
