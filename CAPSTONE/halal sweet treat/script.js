const menuButton = document.querySelector('.menu-button');
const mobileNav = document.querySelector('.mobile-nav');

menuButton.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
});

mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
    });
});

const categoryTabs = document.querySelectorAll('.category-tab');
const menuCards = document.querySelectorAll('.menu-card');

categoryTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        categoryTabs.forEach((item) => {
            item.classList.remove('active');
            item.setAttribute('aria-selected', 'false');
        });

        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        const category = tab.dataset.category;

        menuCards.forEach((card) => {
            card.classList.toggle('hidden', category !== 'all' && card.dataset.category !== category);
        });
    });
});

const cartCount = document.querySelector('.cart-count');
const toast = document.querySelector('.toast');
let count = 0;
let toastTimer;

document.querySelectorAll('.add-button').forEach((button) => {
    button.addEventListener('click', () => {
        count += 1;
        cartCount.textContent = String(count);
        button.classList.add('added');
        button.textContent = '✓';
        toast.textContent = `${button.dataset.item} added to your basket`;
        toast.classList.add('show');

        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2400);

        window.setTimeout(() => {
            button.classList.remove('added');
            button.textContent = '+';
        }, 900);
    });
});
