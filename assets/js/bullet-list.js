window.addEventListener("DOMContentLoaded", function (event) {
    var icons = document.querySelectorAll(".premium-bullet-list__content-wrap");
    if (!icons) return;

    icons.forEach(function (icon) {

        var type = icon.getAttribute("data-icontype"),
            id = icon.getAttribute("id");
        if (type === "svg") {
            var svg = document.getElementById(
                `premium-list-item-svg-${id}`
            )
            // The icon's text is post content: PBG_Svg cleans it right before it is inserted.
            if (svg && window.PBG_Svg) {
                window.PBG_Svg.render(svg, svg.getAttribute("data-src"));
            }
        }
    })
})