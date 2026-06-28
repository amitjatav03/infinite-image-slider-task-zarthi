let cards = document.querySelectorAll(".cards");

let cardsClass = ["card1", "card2", "card3", "card4", "card5"];

cards.forEach((card, idx) => {
    card.classList.add(cardsClass[idx]);
})


setInterval(() => {
    cards.forEach((card, idx) => {
        card.classList.remove(cardsClass[idx]);
    })

    cardsClass.push(cardsClass.shift());
    console.log(cardsClass);

    cards.forEach((card, idx) => {
        card.classList.add(cardsClass[idx]);
        card.style.backgroundImage = `url(./images/img${idx+1}.avif)`;
    })

}, 1000);