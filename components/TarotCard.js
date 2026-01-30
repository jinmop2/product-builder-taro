class TarotCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    set card(card) {
        this.shadowRoot.innerHTML = `
            <style>
                .card {
                    width: 150px;
                    height: 250px;
                    margin: 1rem;
                    border-radius: 10px;
                    overflow: hidden;
                    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
                    transition: transform 0.3s ease;
                    position: relative;
                    cursor: pointer;
                }
                .card img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                .card:hover {
                    transform: scale(1.05);
                }
                .card-name {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    background-color: rgba(0, 0, 0, 0.5);
                    color: white;
                    padding: 0.5rem;
                    text-align: center;
                    font-size: 0.9rem;
                }
                .card-meaning {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background-color: rgba(0, 0, 0, 0.8);
                    color: white;
                    padding: 1rem;
                    text-align: center;
                    display: none;
                    font-size: 0.8rem;
                    overflow: auto;
                }
                .card-meaning.show {
                    display: block;
                }
            </style>
            <div class="card">
                <img src="${card.img}" alt="${card.name}">
                <div class="card-name">${card.name}</div>
                <div class="card-meaning">
                    <h3>${card.name}</h3>
                    <p>${card.meaning}</p>
                </div>
            </div>
        `;

        const cardElement = this.shadowRoot.querySelector('.card');
        const meaningElement = this.shadowRoot.querySelector('.card-meaning');

        cardElement.addEventListener('click', () => {
            meaningElement.classList.toggle('show');
        });
    }
}

customElements.define('tarot-card', TarotCard);
