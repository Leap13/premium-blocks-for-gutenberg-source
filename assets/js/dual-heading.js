document.addEventListener("DOMContentLoaded", function () {
    const containers = document.querySelectorAll(".premium-mask-yes");
    containers.forEach(container => {
        let target = container.querySelector(".premium-dheading-block__title");
        target.querySelectorAll("span").forEach(span => {
            // Build the word spans as nodes and set each word as text, so the heading text is never parsed as markup.
            const words = document.createDocumentFragment();
            span.textContent.split(" ").forEach(item => {
                if (item.trim() !== "") {
                    const word = document.createElement("span");
                    word.className = "premium-mask-span";
                    word.textContent = item;
                    words.appendChild(document.createTextNode(" "));
                    words.appendChild(word);
                }
            });
            span.textContent = "";
            span.appendChild(words);
        });
        new Waypoint({
            element: container,
            handler: function () {
                container.classList.add("premium-mask-active");
            },
            offset: "50%", // Adjust the offset as needed
        });
    });
});
