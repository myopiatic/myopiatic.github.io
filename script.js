let count = 0;

disp = document.getElementById("counter");
btn = document.getElementById("clicker");

btn.addEventListener("click", function() {
    count++;
    disp.textContent = count;
});