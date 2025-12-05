const script = document.getElementById("script");
const imagini = ["images/resurse.png", "images/details.png", "images/porturi.png"];
let index = 0;
script.addEventListener("dblclick", function() {
    setInterval(() => {
        index = (index + 1) % imagini.length;
        script.src = imagini[index];
    }, 3000);
    });