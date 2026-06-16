// main.js 
// Connects to HTML elements and handles image loading, zooming, and rendering.
const baseTitle = "Photo Viewer";
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const zoom = document.getElementById('Zoom');

//pan
let offsetX = 0;
let offsetY = 0;
let isPanning = false;
let startX = 0;
let startY = 0;

// state variables
let baseScale = 1;
let zoomScale = 1;
let img = null;

//zoom limits and step
const MaxZoom = 300;
const MinZoom = 10;
const stepZoom = 5;
//button
const importBtn = document.getElementById('importBtn');
const fileInput = document.getElementById('fileInput');
const rotateLeftBtn = document.getElementById('rotateLeft');
const rotateRightBtn = document.getElementById('rotateRight');
// horizontal and vertical flip buttons
const flipHBtn = document.getElementById('flipH');
const flipVBtn = document.getElementById('flipV');

// Set initial document title
document.title = baseTitle;

function updateTitle(name = "") {
    document.title = name ? `${baseTitle} ${name}` : baseTitle;
}

importBtn.addEventListener('click', () => {
    fileInput.click();
});
function clampZoom(value) {
   return Math.min(Math.max(value, MinZoom), MaxZoom);
}
function drawImage() {
    if (!img) return;

    const scale = baseScale * zoomScale;

    const width = img.width * scale;
    const height = img.height * scale;

    const x = (canvas.width - width) / 2 + offsetX;
    const y = (canvas.height - height) / 2 + offsetY;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, x, y, width, height);
}

// Handle file input change
fileInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) {
        updateTitle();
        return;
    }

    updateTitle(file.name);

    const reader = new FileReader();

    reader.onload = (e) => {
        img = new Image();

        img.onload = () => {
            

            baseScale = Math.min(
                canvas.width / img.width,
                canvas.height / img.height,
            );
            zoom.value = 100;
            zoomScale = 1;

            offsetX = 0;
            offsetY = 0;
            
            drawImage();
        };

        img.src = e.target.result;
    };

    reader.readAsDataURL(file);
});
rotateLeftBtn.addEventListener('click', () => {
    if (!img) return;

    const offscreenCanvas = document.createElement('canvas');
    const offscreenCtx = offscreenCanvas.getContext('2d');

    offscreenCanvas.width = img.height;
    offscreenCanvas.height = img.width;

    offscreenCtx.translate(offscreenCanvas.width / 2, offscreenCanvas.height / 2);
    offscreenCtx.rotate(-Math.PI / 2);
    offscreenCtx.drawImage(img, -img.width / 2, -img.height / 2);

    img = new Image();
    img.onload = () => {
        offsetX = 0;
        offsetY = 0;
        drawImage();
    };
    img.src = offscreenCanvas.toDataURL();
});

rotateRightBtn.addEventListener('click', () => {
    if (!img) return;

    const offscreenCanvas = document.createElement('canvas');
    const offscreenCtx = offscreenCanvas.getContext('2d');

    offscreenCanvas.width = img.height;
    offscreenCanvas.height = img.width;

    offscreenCtx.translate(offscreenCanvas.width / 2, offscreenCanvas.height / 2);
    offscreenCtx.rotate(Math.PI / 2);
    offscreenCtx.drawImage(img, -img.width / 2, -img.height / 2);

    img = new Image();
    img.onload = () => {
        offsetX = 0;
        offsetY = 0;
        drawImage();
    };
    img.src = offscreenCanvas.toDataURL();
});

// Flip horizontal
flipHBtn.addEventListener('click', () => {
    if (!img) return;

    const offscreenCanvas = document.createElement('canvas');
    const offscreenCtx = offscreenCanvas.getContext('2d');

    offscreenCanvas.width = img.width;
    offscreenCanvas.height = img.height;

    offscreenCtx.translate(img.width, 0);
    offscreenCtx.scale(-1, 1);
    offscreenCtx.drawImage(img, 0, 0);

    img = new Image();
    img.onload = () => {
        offsetX = 0;
        offsetY = 0;
        drawImage();
    };
    img.src = offscreenCanvas.toDataURL();
});

// Flip vertical
flipVBtn.addEventListener('click', () => {
    if (!img) return;

    const offscreenCanvas = document.createElement('canvas');
    const offscreenCtx = offscreenCanvas.getContext('2d');

    offscreenCanvas.width = img.width;
    offscreenCanvas.height = img.height;

    offscreenCtx.translate(0, img.height);
    offscreenCtx.scale(1, -1);
    offscreenCtx.drawImage(img, 0, 0);

    img = new Image();
    img.onload = () => {
        offsetX = 0;
        offsetY = 0;
        drawImage();
    };
    img.src = offscreenCanvas.toDataURL();
});
// Handle zooming with mouse wheel
canvas.addEventListener('wheel', (e) => {
    e.preventDefault();

    let value = Number(zoom.value);
    value += e.deltaY < 0 ? stepZoom : -stepZoom;
    value = clampZoom(value);

    zoom.value = value;
    zoomScale = value / 100;

    drawImage();
}, { passive: false });


zoom.addEventListener('input', () => {
    zoom.value = clampZoom(zoom.value);
    zoomScale = zoom.value / 100;
    drawImage();
});

function resizeCanvas() {
    const container = canvas.parentElement;
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;
}
canvas.addEventListener('mousedown', (e) => {
    isPanning = true;
    startX = e.clientX - offsetX;
    startY = e.clientY - offsetY;
});

canvas.addEventListener('mousemove', (e) => {
    if (!isPanning) return;

    offsetX = e.clientX - startX;
    offsetY = e.clientY - startY;

    drawImage();
});

canvas.addEventListener('mouseup', () => {
    isPanning = false;
});

canvas.addEventListener('mouseleave', () => {
    isPanning = false;
});

// Initial resize and setup resize listener

resizeCanvas();
window.addEventListener('resize', resizeCanvas);