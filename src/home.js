export function loadHome(){
    const content = document.getElementById('content');

    content.replaceChildren();

    const header = document.createElement('h1');
    header.textContent = 'Welcome to Our Restaurant';

    const para1 = document.createElement('p');
    para1.textContent = 'Your One Stop Place For All Things Eddible';

    const customerReviews = document.createElement('h2');
    customerReviews.textContent = 'What Others Customers Think Of Us';

    const review1 = document.createElement('p');
    review1.textContent = 'This is genuinely the BEST restaurant i have been to!';

    const review2 = document.createElement('p');
    review2.textContent = 'Best customer service ngl';

    const review3 = document.createElement('p');
    review3.textContent = 'They are lwk cooking in there ngl 😭';

    content.appendChild(header);
    content.appendChild(para1);
    content.appendChild(customerReviews);
    content.appendChild(review1);
    content.appendChild(review2);
    content.appendChild(review3);
}