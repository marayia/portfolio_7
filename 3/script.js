$(document).ready(function () {
    const today = new Date().getDay(); // 0 = Sunday

    if (today === 0) {
        $("#dayMessage")
            .text("It is Sunday!")
            .css("color", "green");
    } else {
        $("#dayMessage")
            .text("It is not Sunday.")
            .css("color", "blue");
    }
});