export function ourMenu(){
    const content = document.getElementById('content');

    content.replaceChildren();

    const menuHeader = document.createElement('h1');
    menuHeader.textContent = 'Our Various Dishes';

    const dish1 = document.createElement('p');
    dish1.textContent = 'Burger ------------------------- $20';

    const dish2 = document.createElement('p');
    dish2.textContent = 'Coffee ------------------------- $10';

    const dish3 = document.createElement('p');
    dish3.textContent = 'Fries -------------------------- $20.50';

    const dish4 = document.createElement('p');
    dish4.textContent = 'Nuggets ------------------------ $30';

    const dish5 = document.createElement('p');
    dish5.textContent = 'Hot Dog ------------------------ $15';

    const dish6 = document.createElement('p');
    dish6.textContent = 'Beef --------------------------- $70';

    content.appendChild(menuHeader);
    content.appendChild(dish1);
    content.appendChild(dish2);
    content.appendChild(dish3);
    content.appendChild(dish4);
    content.appendChild(dish5);
    content.appendChild(dish6);
}