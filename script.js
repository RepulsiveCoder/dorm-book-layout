// oxlint-disable no-unused-vars

function openCloseDoor(item) {
    if (item.classList.contains('locked') || item.classList.contains('reserved')) {
        return;
    }

    if (item.classList.contains('open')) {
        item.classList.remove('open');
        item.classList.add('closed');
    } else {
        item.classList.add('open');
        item.classList.remove('closed');
    }
}

function resizeToFit(itm) {
    itm.style.zoom = '1';
    const portraitQuery = window.matchMedia("(orientation: portrait)");
    const containerWidth = itm.clientWidth + 10;
    const parentWidth = portraitQuery.matches ? window.innerHeight : itm.parentElement.clientWidth;

    if (containerWidth > parentWidth) {
        const zoomLevel =  parentWidth / containerWidth;
        itm.style.zoom = zoomLevel;
        if (portraitQuery.matches) {
            itm.parentElement.style.height = window.innerHeight + 'px';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const houses = document.querySelectorAll('.house');
    houses.forEach(house => {
        resizeToFit(house);
    });
});

window.addEventListener('resize', () => {
    const houses = document.querySelectorAll('.house');
    houses.forEach(house => {
        resizeToFit(house);
    });
});
