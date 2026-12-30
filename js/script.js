



// links for viewport section changes

const links = document.querySelectorAll("[data-page]");

links.forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();

        const page = link.dataset.page;

        loadPage(page);
    });
});


async function loadPage(page){
    const response = await fetch(`pages/${page}/${page}.html`);

    const html = await response.text();

    document.querySelector('#board').innerHTML = html;


    const cssId = `css-${page}`;
    if (!document.getElementById(cssId)) {
        const link = document.createElement('link');
        link.id = cssId;
        link.rel = 'stylesheet';
        link.href = `css/${page}.css`; // Assumes your CSS is in a 'css' folder
        document.head.appendChild(link);
    }
};
