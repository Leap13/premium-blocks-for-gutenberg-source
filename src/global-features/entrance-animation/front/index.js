const ATTENTION_SEEKERS = new Set([
    "pbg-bounce",
    "pbg-flash",
    "pbg-pulse",
    "pbg-rubber-band",
    "pbg-shake",
    "pbg-head-shake",
    "pbg-swing",
    "pbg-tada",
    "pbg-wobble",
    "pbg-jello",
]);

function getDevice() {
    const { breakPoints } = PBG_EntranceAnimation;
    if (window.matchMedia(breakPoints.desktop).matches) return "Desktop";
    if (
        window.matchMedia(breakPoints.tablet).matches &&
        !window.matchMedia(breakPoints.mobile).matches
    )
        return "Tablet";
    if (window.matchMedia(breakPoints.mobile).matches) return "Mobile";
    return "Desktop";
}

function resolveAnimationClass(entranceAnimation, device) {
    const animation = entranceAnimation?.animation;
    if (animation?.[device] === "none") return "";
    if (!animation?.[device] || animation?.[device] === "") {
        return (
            (device === "Mobile" &&
                (animation?.Tablet || animation?.Desktop)) ||
            (device === "Tablet" && animation?.Desktop) ||
            animation?.Desktop ||
            ""
        );
    }
    return animation?.[device] || "";
}

function getClientId(blockElement) {
    const prefix = "pbg-animation-";
    const cls = Array.from(blockElement.classList).find((c) =>
        c.startsWith(prefix),
    );
    return cls ? cls.replace(prefix, "") : null;
}

window.addEventListener("DOMContentLoaded", () => {
    const blocks = document.querySelectorAll('[class*="pbg-animation-"]');
    if (!blocks.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const el = entry.target;

                const clientId = getClientId(el);
                if (!clientId) return;

                const data = PBG_EntranceAnimation[clientId];
                if (!data) return;

                // Resolve against the current device. Keep observing when there
                // is nothing to play, so an element whose animation only exists
                // at another breakpoint still runs after a rotate or resize.
                const animationClass = resolveAnimationClass(data, getDevice());
                if (!animationClass) return;

                observer.unobserve(el);

                el.style.animationFillMode = "both";
                el.style.animationTimingFunction = data.curve || "";
                el.style.animationDuration = data.duration
                    ? `${data.duration}ms`
                    : "";
                el.style.animationDelay = data.delay ? `${data.delay}ms` : "";

                if (ATTENTION_SEEKERS.has(animationClass)) {
                    el.style.opacity = "1";
                }

                el.classList.add(animationClass);
            });
        },
        { threshold: 0.1 },
    );

    blocks.forEach((el) => observer.observe(el));
});
