export function contactUs(){
    const content = document.getElementById('content');

    content.replaceChildren();

    const contactHeader = document.createElement('h1');
    contactHeader.textContent = 'You Can Reach Us Via:'

    const contact1 = document.createElement('p');
    contact1.textContent = 'VeryRealemail@gmail.com';

    const contact2 = document.createElement('p');
    contact2.textContent = 'TotallyNotFake@gmail.com';

    const outroMsg = document.createElement('h3');
    outroMsg.textContent = 'We Look Forward to Hearing From You';

    content.appendChild(contactHeader);
    content.appendChild(contact1);
    content.appendChild(contact2);
    content.appendChild(outroMsg);
}