// ==================== HERO SECTION ====================
class HeroSection extends HTMLElement {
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
                }

                .hero-container {
                    position: relative;
                    width: 100%;
                    min-height: 100vh;
                    background:
                        linear-gradient(135deg, rgba(44, 26, 14, 0.82) 0%, rgba(60, 30, 10, 0.86) 50%, rgba(35, 18, 5, 0.84) 100%),
                        url('assets/cookie.jpeg') center / cover no-repeat;
                    color: #F5DEB3;
                    font-family: 'Sora', sans-serif;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 60px 40px;
                    box-sizing: border-box;
                    overflow: hidden;
                    margin: 0;
                }

                .hero-container::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background-image:
                        radial-gradient(circle at 15% 50%, rgba(255,255,255,0.025) 1px, transparent 1px),
                        radial-gradient(circle at 85% 30%, rgba(255,255,255,0.025) 1px, transparent 1px);
                    background-size: 48px 48px, 72px 72px;
                    z-index: 1;
                    pointer-events: none;
                    opacity: 0.6;
                }

                .hero-container::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    height: 220px;
                    background: linear-gradient(to top, rgba(24, 8, 4, 0.60) 0%, transparent 100%);
                    z-index: 1;
                    pointer-events: none;
                }

                .content {
                    text-align: center;
                    max-width: 900px;
                    z-index: 2;
                    position: relative;
                    animation: fadeInUp 0.8s ease-out;
                }

                .cookie-badge {
                    display: inline-block;
                    background: rgba(210, 105, 30, 0.15);
                    border: 1px solid rgba(210, 105, 30, 0.35);
                    color: #E8A87C;
                    padding: 8px 20px;
                    border-radius: 30px;
                    font-size: 0.85rem;
                    font-weight: 600;
                    letter-spacing: 1px;
                    text-transform: uppercase;
                    margin-bottom: 28px;
                    animation: fadeInUp 0.8s ease-out 0s backwards;
                }

                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                h1 {
                    font-size: clamp(1.8rem, 5vw, 3.4rem);
                    font-weight: 700;
                    line-height: 1.2;
                    margin: 0 0 30px 0;
                    letter-spacing: -0.5px;
                    animation: fadeInUp 0.8s ease-out 0.1s backwards;
                }

                .heading-white {
                    color: #ffffff;
                    font-family: 'Sora', sans-serif;
                    font-weight: 600;
                }

                .heading-highlight {
                    background: var(--primary-gradient);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    font-family: 'Playfair Display', serif;
                    font-weight: 700;
                    font-style: italic;
                    display: inline-block;
                }

                .description {
                    font-size: clamp(1rem, 2.5vw, 1.15rem);
                    color: #C4956A;
                    line-height: 1.8;
                    margin: 0 auto 50px auto;
                    font-weight: 400;
                    max-width: 680px;
                    letter-spacing: 0.3px;
                    animation: fadeInUp 0.8s ease-out 0.2s backwards;
                }

                .buttons {
                    display: flex;
                    gap: 16px;
                    justify-content: center;
                    flex-wrap: wrap;
                    animation: fadeInUp 0.8s ease-out 0.3s backwards;
                }

                .button {
                    display: inline-block;
                    padding: 16px 36px;
                    background: var(--primary-gradient);
                    color: #ffffff;
                    text-decoration: none;
                    border: none;
                    border-radius: 10px;
                    font-size: 1rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    box-shadow: 0 10px 30px rgba(210, 105, 30, 0.30);
                    font-family: 'Sora', sans-serif;
                    letter-spacing: 0.5px;
                }

                .button:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 15px 40px rgba(210, 105, 30, 0.45);
                }

                .button.secondary {
                    background: transparent;
                    border: 1.5px solid rgba(210, 105, 30, 0.5);
                    color: #E8A87C;
                    box-shadow: none;
                }

                .button.secondary:hover {
                    background: rgba(210, 105, 30, 0.12);
                    border-color: #D2691E;
                    box-shadow: none;
                }

                @media (max-width: 768px) {
                    h1 {
                        margin-bottom: 20px;
                    }

                    .hero-container {
                        padding: 40px 30px;
                    }

                    .description {
                        margin-bottom: 35px;
                    }

                    .buttons {
                        flex-direction: column;
                        align-items: center;
                    }

                    .button {
                        width: 100%;
                        max-width: 280px;
                        text-align: center;
                    }
                }
            </style>

            <div class="hero-container">
                <div class="content">
                    <div class="cookie-badge">Cookies Artesanais desde 2025</div>
                    <h1>
                        <span class="heading-white">Feitos com carinho,</span><br>
                        <span class="heading-highlight">cheios de sabor</span>
                    </h1>
                    <p class="description">
                        Da cozinha para a sua casa. A Flavor Cookies nasceu da paixão por criar receitas únicas,
                        com ingredientes selecionados e o cuidado que cada cookie merece.
                        Peça pelo iFood ou Anota Aí e receba em casa!
                    </p>
                    <div class="buttons">
                        <button class="button" onclick="document.getElementById('sales-cta-component').scrollIntoView({behavior:'smooth'})">Fazer Pedido</button>
                        <button class="button secondary" onclick="document.getElementById('cases-container').scrollIntoView({behavior:'smooth'})">Ver Sabores</button>
                    </div>
                </div>
            </div>
        `;
    }
}

customElements.define('hero-section', HeroSection);
