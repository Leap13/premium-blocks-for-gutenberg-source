window.addEventListener("DOMContentLoaded", (event) => {
    const icons = document.querySelectorAll(".premium-button__wrap");
  
    if (!icons) return;
  
    icons.forEach((icon) => {
      const type = icon.getAttribute("data-icontype");
      const id = icon.getAttribute("id");
  
      if (type === "svg") {
        const svg = document.getElementById(`premium-button-svg-${id}`);
        // The icon's text is post content: PBG_Svg cleans it right before it is inserted.
        if (svg && window.PBG_Svg) {
          window.PBG_Svg.render(svg, svg.getAttribute("data-src"));
        }
      }
    });
  });
  