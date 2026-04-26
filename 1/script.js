$(document).ready(function () {
    const colors = ["black", "blue", "green"];
    let index = 0;

    setInterval(function () {
        index = (index + 1) % colors.length;
        $("#helloText").css("color", colors[index]);
    }, 1000);
});