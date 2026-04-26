$(document).ready(function () {
    const $rows = $("#dataTable tbody tr");
    let currentIndex = -1; // no row highlighted initially

    $("#nextBtn").on("click", function () {
        // Remove highlight from current row
        if (currentIndex >= 0) {
            $rows.eq(currentIndex).find("td").css("color", "");
        }

        // Advance index cyclically
        currentIndex = (currentIndex + 1) % $rows.length;

        // Highlight next row
        $rows.eq(currentIndex).find("td").css("color", "red");
    });

    $("#clearBtn").on("click", function () {
        $rows.find("td").css("color", "");
        currentIndex = -1;
    });
});