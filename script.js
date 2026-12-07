const button = document.getElementById("darkmode");

button.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        button.innerHTML = '<span class="button-text">hell</span><span>☀</span>';
    } else {
        button.innerHTML = '<span>☾</span><span class="button-text">dunkel</span>';
    }
});


const muehle = document.querySelector(".muehle");
const popupMuehle = document.getElementById("popup-muehle");
const schliessen = popupMuehle.querySelector(".schliessen");

muehle.addEventListener("click", function () {
    popupMuehle.style.display = "block";
});

schliessen.addEventListener("click", function () {
    popupMuehle.style.display = "none";
});


const dampflanze = document.querySelector(".dampflanze");
const popupDampflanze = document.getElementById("popup-dampflanze");

dampflanze.addEventListener("click", function () {
    popupDampflanze.style.display = "block";
});

popupDampflanze.querySelector(".schliessen").addEventListener("click", function () {
    popupDampflanze.style.display = "none";
});


const tamper = document.querySelector(".tamper");
const popupTamper = document.getElementById("popup-tamper");

tamper.addEventListener("click", function () {
    popupTamper.style.display = "block";
});

popupTamper.querySelector(".schliessen").addEventListener("click", function () {
    popupTamper.style.display = "none";
});