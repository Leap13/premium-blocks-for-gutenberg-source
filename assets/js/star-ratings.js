window.addEventListener("DOMContentLoaded", function (event) {
    var icons = document.querySelectorAll(".premium-star-ratings");
    if (!icons) return;

    icons.forEach(function (icon) {

        var type = icon.getAttribute("data-ratingIcon"),
            id = icon.getAttribute("id");
        if (type === "svg") {
            var svgs = icon.querySelectorAll(`.premium-star-ratings-svg-class-${id}`);
            svgs.forEach(function (svg) {
                // The icon's text is post content: PBG_Svg cleans it right before it is inserted.
                if (window.PBG_Svg) {
                    window.PBG_Svg.render(svg, svg.getAttribute("data-src"));
                }
            });
        }
    })
})