import { reviews } from '../data/reviews.js';

document.addEventListener('DOMContentLoaded', () => {

console.log("JS is connected");
console.log(reviews);

const hamburgerElement = document.querySelector('#theButton');
const navElement = document.querySelector('#theNav');

hamburgerElement.addEventListener('click', () => {
    console.log("clicked");
    hamburgerElement.classList.toggle('open');
    navElement.classList.toggle('open');
});

const myTarget = document.querySelector("#cards");

for (let x = 0; x < reviews.length; x++) {

    const mySection = document.createElement('section');

    const myName = document.createElement('h3');
    myName.textContent = reviews[x].name;

    const myReview = document.createElement('p');
    myReview.textContent = reviews[x].text;

    const starsContainer = document.createElement('div');
    starsContainer.classList.add('stars-row');

    for (let i = 0; i < reviews[x].stars; i++) {
        const star = document.createElement('img');
        star.src = 'images/star.svg';
        star.alt = 'star';
        star.classList.add('single-star');

        starsContainer.appendChild(star);
    }

    // build card
    mySection.appendChild(myName);
    mySection.appendChild(starsContainer);
    mySection.appendChild(myReview);

    myTarget.appendChild(mySection);
}

});