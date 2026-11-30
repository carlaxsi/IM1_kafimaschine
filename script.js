const button = document.getElementById("darkmode");

button.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        button.innerHTML = '<span class="button-text">hell</span><span>☀</span>';
    } else {
        button.innerHTML = '<span>☾</span><span class="button-text">dunkel</span>';
    }

});

