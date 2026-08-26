function openPDF(file) {
    window.open(file, "_blank");
}


function searchChapters() {

    const search = document
        .getElementById("search")
        .value
        .toLowerCase();

    const chapters = document.querySelectorAll(".chapter");

    chapters.forEach(chapter => {

        const name = chapter
            .getAttribute("data-name")
            .toLowerCase();

        if (name.includes(search)) {
            chapter.style.display = "grid";
        } else {
            chapter.style.display = "none";
        }

    });
}