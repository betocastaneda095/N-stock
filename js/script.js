



// links for viewport section changes

const links = document.querySelectorAll("[data-page]");

links.forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault;

        const page = link.dataset.page;

        loadPage(page);
    });
});


async function loadPage(page){
    const response = await fetch(`pages/${page}.html`);

    const html = await response.text();

    document.querySelector('#board').innerHTML = html;
};
