function loadCatFact() {
      fetch("https://catfact.ninja/fact")
        .then(response => response.json())
        .then(data => {
          document.getElementById("txt").textContent = data.fact;
        })
        .catch(error => {
          console.error("Error:", error);
          document.getElementById("txt").textContent = "Could not fetch a cat fact.";
        });
    }

let current = 1;
let btn2 = document.getElementById("btn2");
document.getElementById("btn1").addEventListener("click", function () {
  const link = document.getElementById("theme-link");

  if (current === 1) {
    link.href = "style.css";
    btn1.textContent="Light Mode";
    current = 2;
  } else {
    link.href = "light.css";
    current = 1;
    btn1.textContent="Dark Mode";
  }
});