// ==================== HEADER SECTION ====================
class HeaderSection extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.menuOpen = false;
    }

    connectedCallback() {
        this.render();
    }

    toggleMenu() {
        this.menuOpen = !this.menuOpen;
        const drawer = this.shadowRoot.querySelector('.mobile-drawer');
        const overlay = this.shadowRoot.querySelector('.mobile-overlay');

        if (this.menuOpen) {
            drawer.classList.add('open');
            overlay.classList.add('open');
        } else {
            drawer.classList.remove('open');
            overlay.classList.remove('open');
        }
    }

    scrollToSection(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        if (this.menuOpen) {
            this.toggleMenu();
        }
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    --primary-gradient: linear-gradient(135deg, #D2691E 0%, #8B4513 50%, #5D3118 100%);
                    --bg-dark: #2C1A0E;
                    --text-light: #F5DEB3;
                    --text-muted: #C4956A;
                }

                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                header {
                    background: rgba(44, 26, 14, 0.97);
                    backdrop-filter: blur(10px);
                    border-bottom: 1px solid rgba(210, 105, 30, 0.2);
                    position: sticky;
                    top: 0;
                    z-index: 1000;
                }

                .header-container {
                    max-width: 1400px;
                    margin: 0 auto;
                    padding: 0 24px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    height: 70px;
                    font-family: 'Sora', sans-serif;
                }

                .logo {
                    cursor: pointer;
                    line-height: 1.2;
                }

                .logo-text {
                    color: #ffffff;
                    font-size: 1.5rem;
                    font-weight: 700;
                }

                .logo-highlight {
                    background: var(--primary-gradient);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    font-style: italic;
                    font-size: 0.85rem;
                }

                nav {
                    display: flex;
                }

                .nav-links {
                    display: flex;
                    gap: 36px;
                    list-style: none;
                }

                .nav-links button {
                    background: none;
                    border: none;
                    color: var(--text-light);
                    font-size: 0.95rem;
                    cursor: pointer;
                    padding: 8px 0;
                    font-family: 'Sora', sans-serif;
                    transition: color 0.2s ease;
                }

                .nav-links button:hover {
                    color: #D2691E;
                }

                /* ================= MOBILE ================= */

                .hamburger {
                    display: none;
                    flex-direction: column;
                    gap: 5px;
                    cursor: pointer;
                }

                .hamburger span {
                    width: 24px;
                    height: 2px;
                    background: #fff;
                }

                .mobile-overlay {
                    position: fixed;
                    inset: 0;
                    background: rgba(0,0,0,0.5);
                    opacity: 0;
                    pointer-events: none;
                    transition: opacity .3s;
                    z-index: 999;
                }

                .mobile-overlay.open {
                    opacity: 1;
                    pointer-events: auto;
                }

                .mobile-drawer {
                    position: fixed;
                    top: 0;
                    right: -260px;
                    width: 260px;
                    height: 100vh;
                    background: #2C1A0E;
                    padding: 24px;
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                    transition: right .3s ease;
                    z-index: 1000;
                }

                .mobile-drawer.open {
                    right: 0;
                }

                .mobile-drawer button {
                    background: none;
                    border: none;
                    color: #F5DEB3;
                    font-size: 1rem;
                    text-align: left;
                    cursor: pointer;
                    font-family: 'Sora', sans-serif;
                    padding: 8px 0;
                    border-bottom: 1px solid rgba(210, 105, 30, 0.15);
                }

                /* Desktop - esconde elementos mobile */
                @media (min-width: 769px) {
                    .mobile-overlay,
                    .mobile-drawer {
                        display: none !important;
                    }
                }

                /* Mobile */
                @media (max-width: 768px) {
                    nav {
                        display: none;
                    }

                    .hamburger {
                        display: flex;
                    }
                }
            </style>

            <header>
                <div class="header-container">
                    <div class="logo">
                        <div class="logo-text">Flavor</div>
                        <div class="logo-highlight">Cookies</div>
                    </div>

                    <nav>
                        <ul class="nav-links">
                            <li><button onclick="this.getRootNode().host.scrollToSection('hero-section')">Início</button></li>
                            <li><button onclick="this.getRootNode().host.scrollToSection('secao-estrategica')">Sobre Nós</button></li>
                            <li><button onclick="this.getRootNode().host.scrollToSection('cases-container')">Nossos Cookies</button></li>
                            <li><button onclick="this.getRootNode().host.scrollToSection('sales-cta-component')">Como Pedir</button></li>
                        </ul>
                    </nav>

                    <div class="hamburger" onclick="this.getRootNode().host.toggleMenu()">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </header>

            <div class="mobile-overlay" onclick="this.getRootNode().host.toggleMenu()"></div>

            <div class="mobile-drawer">
                <button onclick="this.getRootNode().host.scrollToSection('hero-section')">Início</button>
                <button onclick="this.getRootNode().host.scrollToSection('secao-estrategica')">Sobre Nós</button>
                <button onclick="this.getRootNode().host.scrollToSection('cases-container')">Nossos Cookies</button>
                <button onclick="this.getRootNode().host.scrollToSection('sales-cta-component')">Como Pedir</button>
            </div>
        `;
    }
}

customElements.define('header-section', HeaderSection);
