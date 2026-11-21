// @ts-ignore
const { invoke } = window.__TAURI__.core;

window.addEventListener("DOMContentLoaded", () => {
    const leftPanel = document.getElementById("leftPanel");
    const rightPanel = document.getElementById("rightPanel");
    const leftResizer = document.getElementById("leftPanelResizer");
    const rightResizer = document.getElementById("rightPanelResizer");

    setupResizer(leftResizer, leftPanel, "left");
    setupResizer(rightResizer, rightPanel, "right");

    
});

function setupResizer(resizer, panel, side) {
    resizer.addEventListener("mousedown", (e) => {
        e.preventDefault();

        const onMove = (e) => {
            const rect = panel.getBoundingClientRect();
            const newWidth = side === "left"
                ? e.clientX - rect.left
                : rect.right - e.clientX;
            if (newWidth > 50) {
                panel.style.width = newWidth + "px";
            }
        };

        const onUp = () => {
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);
        };

        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
    });
}