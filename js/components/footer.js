// ==================== FOOTER COMPONENT ====================
class FooterSection extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
            <style>
                :host {
                    --primary-gradient: linear-gradient(135deg, #D2691E 0%, #8B4513 50%, #5D3118 100%);
                    --bg-dark: #2C1A0E;
                    --bg-darker: #1A0F07;
                    --text-light: #F5DEB3;
                    --text-muted: #C4956A;
                    --border-color: rgba(210, 105, 30, 0.15);
                }

                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                .footer-container {
                    background: linear-gradient(135deg, var(--bg-dark) 0%, var(--bg-darker) 100%);
                    color: var(--text-light);
                    font-family: 'Sora', sans-serif;
                    padding: 60px 40px 30px;
                    border-top: 1px solid var(--border-color);
                }

                .footer-content {
                    max-width: 1200px;
                    margin: 0 auto;
                }

                .footer-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                    gap: 50px;
                    margin-bottom: 50px;
                }

                .logo {
                    font-size: 1.5rem;
                    font-weight: 700;
                    letter-spacing: -0.5px;
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 0;
                    line-height: 1.2;
                    margin-bottom: 16px;
                }

                .logo-text {
                    color: #ffffff;
                    font-size: 1.5rem;
                }

                .logo-highlight {
                    background: var(--primary-gradient);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    font-style: italic;
                    font-size: 0.85rem;
                }

                .company-info p {
                    color: var(--text-muted);
                    font-size: 0.9rem;
                    line-height: 1.7;
                    margin-bottom: 20px;
                }

                .footer-section h3 {
                    font-size: 1rem;
                    font-weight: 700;
                    margin-bottom: 16px;
                    color: var(--text-light);
                    letter-spacing: 0.3px;
                }

                .footer-section ul {
                    list-style: none;
                }

                .footer-section ul li {
                    margin-bottom: 10px;
                }

                .footer-section ul li a {
                    color: var(--text-muted);
                    text-decoration: none;
                    font-size: 0.9rem;
                    transition: color 0.2s ease;
                    display: inline-block;
                }

                .footer-section ul li a:hover {
                    color: #D2691E;
                }

                .social-links {
                    display: flex;
                    gap: 12px;
                    margin-top: 16px;
                }

                .social-links a {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 40px;
                    height: 40px;
                    background: rgba(210, 105, 30, 0.10);
                    border: 1px solid var(--border-color);
                    border-radius: 50%;
                    color: #D2691E;
                    text-decoration: none;
                    transition: all 0.3s ease;
                    font-size: 1rem;
                }

                .social-links a:hover {
                    background: var(--primary-gradient);
                    color: #ffffff;
                    border-color: transparent;
                    transform: translateY(-3px);
                    box-shadow: 0 8px 20px rgba(210, 105, 30, 0.30);
                }

                .footer-divider {
                    height: 1px;
                    background: var(--border-color);
                    margin: 40px 0 24px;
                }

                .footer-bottom {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 16px;
                }

                .footer-bottom-text {
                    color: var(--text-muted);
                    font-size: 0.85rem;
                }

                @media (max-width: 768px) {
                    .footer-container {
                        padding: 50px 24px 24px;
                    }

                    .footer-grid {
                        gap: 36px;
                    }

                    .footer-bottom {
                        flex-direction: column;
                        align-items: flex-start;
                    }
                }
            </style>

            <footer class="footer-container">
                <div class="footer-content">
                    <div class="footer-grid">
                        <div class="footer-section company-info">
                            <div class="logo">
                                <span class="logo-text">Flavor</span>
                                <span class="logo-highlight">Cookies</span>
                            </div>
                            <p>
                                Cookies artesanais feitos com carinho, técnica e ingredientes selecionados.
                                Desde maio de 2025, adoçando o seu dia.
                            </p>
                            <div class="social-links">
                                <a href="https://www.instagram.com/flavorcookiesbr?igsh=MTI2OXpyaGJpdW4yMQ%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                                    </svg>
                                </a>
                            </div>
                        </div>

                        <div class="footer-section">
                            <h3>Navegação</h3>
                            <ul>
                                <li><a href="#hero-section">Início</a></li>
                                <li><a href="#secao-estrategica">Sobre Nós</a></li>
                                <li><a href="#cases-container">Nossos Cookies</a></li>
                                <li><a href="#sales-cta-component">Como Pedir</a></li>
                            </ul>
                        </div>

                        <div class="footer-section">
                            <h3>Onde Pedir</h3>
                            <ul>
                                <li><a href="https://www.ifood.com.br" target="_blank" rel="noopener noreferrer">iFood</a></li>
                                <li><a href="https://www.anotaai.com" target="_blank" rel="noopener noreferrer">Anota Aí</a></li>
                            </ul>
                        </div>
                    </div>

                    <div class="footer-divider"></div>

                    <div class="footer-bottom">
                        <div class="footer-bottom-text">
                            © 2025 Flavor Cookies. Todos os direitos reservados.
                        </div>
                        <div class="footer-bottom-text">
                            Feito com 🍪 e muito amor
                        </div>
                    </div>
                </div>
            </footer>
        `;
  }
}

customElements.define('footer-section', FooterSection);
