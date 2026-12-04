function revealSourceLogo(image) {
    if (image.matches('.source-icon img') && image.naturalWidth > 0) image.classList.add('is-loaded');
}

document.addEventListener('load', event => {
    if (event.target instanceof HTMLImageElement) revealSourceLogo(event.target);
}, true);

document.querySelectorAll('.source-icon img').forEach(revealSourceLogo);
