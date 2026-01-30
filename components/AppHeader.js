class AppHeader extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });

    const title = this.getAttribute('title') || 'Default Title';

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
          padding: 1rem 0;
          text-align: center;
        }
        h1 {
          margin: 0;
          font-size: 3rem;
          font-weight: 700;
          color: white;
          text-shadow: 0 2px 8px rgba(0,0,0,0.3);
        }
      </style>
      <h1>${title}</h1>
    `;
  }
}

customElements.define('app-header', AppHeader);
