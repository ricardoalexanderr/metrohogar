export function checkImage(url) {
    return new Promise(resolve => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = url;
    });
}

export function qs(sel) {
    return document.querySelector(sel);
}

export function qsa(sel) {
    return document.querySelectorAll(sel);
}
