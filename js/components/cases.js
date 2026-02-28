// ==================== NOSSOS COOKIES ====================
class CasesComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const style = document.createElement('style');
    style.textContent = `
            :host {
                --cor-primaria: #ffffff;
                --cor-texto: #2C1A0E;
                --cor-texto-claro: #6B4226;
                --cor-border: #E8D5C0;
                --cor-destaque: #8B4513;
            }

            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }

            :host {
                display: block;
                background-color: #FAF0E6;
                font-family: 'Sora', -apple-system, BlinkMacSystemFont, sans-serif;
                border-top: 1px solid #E8D5C0;
                border-bottom: 1px solid #E8D5C0;
            }

            .container {
                max-width: 1200px;
                margin: 0 auto;
                padding: 120px 20px;
            }

            .header {
                text-align: center;
                margin-bottom: 60px;
            }

            .header h1 {
                font-size: 48px;
                font-weight: 700;
                color: var(--cor-texto);
                margin: 0 0 20px 0;
                letter-spacing: -0.5px;
            }

            .header p {
                font-size: 17px;
                color: var(--cor-texto-claro);
                font-weight: 400;
                max-width: 700px;
                margin: 0 auto;
                line-height: 1.7;
            }

            .cases-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                gap: 28px;
                width: 100%;
            }

            .case-card {
                background: white;
                border-radius: 16px;
                padding: 36px;
                box-shadow: 0 2px 12px rgba(139, 69, 19, 0.07);
                transition: all 0.3s ease;
                border: 1px solid var(--cor-border);
                display: flex;
                flex-direction: column;
            }

            .case-card:hover {
                box-shadow: 0 8px 32px rgba(139, 69, 19, 0.14);
                transform: translateY(-6px);
                border-color: #D2691E;
            }

            .case-icon {
                width: 64px;
                height: 64px;
                margin-bottom: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 14px;
                background: linear-gradient(135deg, #FFF0E0 0%, #FFDFC0 100%);
                font-size: 30px;
                border: 1px solid #E8D5C0;
            }

            .case-title {
                font-size: 20px;
                font-weight: 700;
                color: var(--cor-texto);
                margin: 0 0 12px 0;
                line-height: 1.3;
            }

            .case-description {
                font-size: 14px;
                color: var(--cor-texto-claro);
                line-height: 1.65;
                margin: 0 0 20px 0;
                flex-grow: 1;
            }

            .case-tags {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
                margin-top: auto;
            }

            .tag {
                background: #FFF0E0;
                color: var(--cor-destaque);
                padding: 6px 12px;
                border-radius: 8px;
                font-size: 12px;
                font-weight: 600;
                border: 1px solid #E8D5C0;
                transition: all 0.2s ease;
                white-space: nowrap;
            }

            .tag:hover {
                background: var(--cor-destaque);
                color: white;
                border-color: var(--cor-destaque);
                transform: translateY(-2px);
            }

            @media (max-width: 768px) {
                :host {
                    padding: 50px 0;
                }

                .container {
                    padding: 0 20px;
                }

                .header h1 {
                    font-size: 32px;
                }

                .header p {
                    font-size: 15px;
                }

                .header {
                    margin-bottom: 40px;
                }

                .case-card {
                    padding: 28px;
                }

                .cases-grid {
                    gap: 18px;
                    grid-template-columns: 1fr;
                }
            }
        `;

    const template = document.createElement('template');
    template.innerHTML = `
            <div class="container">
                <div class="header">
                    <h1>Nossos Cookies</h1>
                    <p>
                        Cada sabor é desenvolvido com ingredientes selecionados e muito carinho.
                        Aqui você encontra desde os clássicos irresistíveis até combinações únicas
                        que vão surpreender o seu paladar.
                    </p>
                </div>

                <div class="cases-grid">
                    <div class="case-card">
                        <div class="case-icon">🍫</div>
                        <h3 class="case-title">Chocolate Clássico</h3>
                        <p class="case-description">
                            O cookie favorito de todo mundo. Massa macia, bordas levemente crocantes e
                            gotas generosas de chocolate derretido em cada mordida.
                        </p>
                        <div class="case-tags">
                            <span class="tag">Clássico</span>
                            <span class="tag">Mais Vendido</span>
                        </div>
                    </div>

                    <div class="case-card">
                        <div class="case-icon">🤍</div>
                        <h3 class="case-title">Chocolate Branco com Macadâmia</h3>
                        <p class="case-description">
                            Uma combinação sofisticada de chocolate branco cremoso com pedaços crocantes
                            de macadâmia. Doçura na medida certa.
                        </p>
                        <div class="case-tags">
                            <span class="tag">Especial</span>
                            <span class="tag">Premium</span>
                        </div>
                    </div>

                    <div class="case-card">
                        <div class="case-icon">🧂</div>
                        <h3 class="case-title">Caramelo com Flor de Sal</h3>
                        <p class="case-description">
                            O equilíbrio perfeito entre o doce do caramelo e o toque delicado da flor de sal.
                            Um sabor que vicia e surpreende a cada mordida.
                        </p>
                        <div class="case-tags">
                            <span class="tag">Exclusivo</span>
                            <span class="tag">Favorito</span>
                        </div>
                    </div>

                    <div class="case-card">
                        <div class="case-icon">❤️</div>
                        <h3 class="case-title">Red Velvet</h3>
                        <p class="case-description">
                            A elegância do red velvet em formato de cookie. Massa aveludada com gotas
                            de chocolate branco, visual irresistível e sabor marcante.
                        </p>
                        <div class="case-tags">
                            <span class="tag">Especial</span>
                            <span class="tag">Visualmente Lindo</span>
                        </div>
                    </div>

                    <div class="case-card">
                        <div class="case-icon">🖤</div>
                        <h3 class="case-title">Oreo</h3>
                        <p class="case-description">
                            Pedaços generosos de Oreo misturados à massa, com cobertura cremosa.
                            Para quem ama o sabor clássico em uma nova versão ainda mais gostosa.
                        </p>
                        <div class="case-tags">
                            <span class="tag">Clássico</span>
                            <span class="tag">Crocante</span>
                        </div>
                    </div>

                    <div class="case-card">
                        <div class="case-icon">🍮</div>
                        <h3 class="case-title">Doce de Leite</h3>
                        <p class="case-description">
                            Todo o sabor do doce de leite artesanal dentro de um cookie macio e perfumado.
                            Uma receita que traz aquele gostinho de casa.
                        </p>
                        <div class="case-tags">
                            <span class="tag">Artesanal</span>
                            <span class="tag">Brasileiro</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

    this.shadowRoot.appendChild(style);
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }
}

customElements.define('cases-component', CasesComponent);
