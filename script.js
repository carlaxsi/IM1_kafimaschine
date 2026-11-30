const button = document.getElementById("darkmode");

button.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        button.textContent = "☀ hell";
    } else {
        button.textContent = "☾ dunkel";
    }

});

