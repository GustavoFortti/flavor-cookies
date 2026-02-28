// ==================== SOBRE NÓS ====================
(function () {
  const container = document.getElementById('secao-estrategica');
  const shadowRoot = container.attachShadow({ mode: 'open' });

  shadowRoot.innerHTML = `
        <div class="secao-wrapper">
            <div class="secao-container">
                <h1 class="secao-titulo">Nossa história</h1>
                <p class="secao-subtitulo">
                  A Flavor Cookies iniciou suas atividades em 22 de maio de 2025, de forma simples e com muito amor.
                  No começo, não havia organização administrativa estruturada — apenas a vontade genuína de
                  transformar uma habilidade na cozinha em uma oportunidade de negócio real.
                  Com o tempo, a busca por aprimoramento levou à formação em Gastronomia pelo IGA,
                  agregando conhecimento técnico e profissional a cada receita.
                </p>

                <div class="secao-cards">
                    <div class="secao-card">
                        <div class="secao-card-tag">FORMAÇÃO & QUALIDADE</div>
                        <h2 class="secao-card-titulo">Do sonho à mesa</h2>
                        <p class="secao-card-texto">
                            O que começou como testes de receitas e vendas para amigos e conhecidos
                            passou a ganhar reconhecimento pela qualidade e pelo sabor presente em cada cookie.
                        </p>
                        <p class="secao-card-texto">
                            A formação em Gastronomia pelo IGA foi o passo que transformou a paixão em profissão,
                            trazendo técnica, consistência e identidade própria para cada produto.
                        </p>
                        <div class="secao-card-destaque">
                            <div class="destaque-item">
                                <span class="destaque-icone">🎓</span>
                                <span class="destaque-texto">Formação em Gastronomia — IGA</span>
                            </div>
                            <div class="destaque-item">
                                <span class="destaque-icone">🍪</span>
                                <span class="destaque-texto">Receitas desenvolvidas com técnica e carinho</span>
                            </div>
                            <div class="destaque-item">
                                <span class="destaque-icone">⭐</span>
                                <span class="destaque-texto">Reconhecida pela qualidade e sabor</span>
                            </div>
                        </div>
                    </div>

                    <div class="secao-card">
                        <div class="secao-card-tag">COMO ATUAMOS</div>
                        <h2 class="secao-card-titulo">Vendas online e delivery</h2>
                        <p class="secao-card-texto">
                            Atualmente a Flavor Cookies atua principalmente com vendas online e delivery,
                            acompanhando as tendências modernas de consumo e levando praticidade
                            a quem quer saborear um bom cookie.
                        </p>
                        <p class="secao-card-texto">
                            Mesmo sendo um negócio de pequeno porte, a busca pela organização,
                            pelo bom atendimento e por uma gestão cada vez mais eficiente
                            guia cada etapa do trabalho.
                        </p>
                        <div class="secao-card-plataformas">
                            <div class="plataforma-item">
                                <span class="plataforma-nome">📱 Anota Aí</span>
                            </div>
                            <div class="plataforma-item">
                                <span class="plataforma-nome">🛵 iFood</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

  const style = document.createElement('style');
  style.textContent = `
        :host {
            --cor-primaria: #FFF8F0;
            --cor-texto: #2C1A0E;
            --cor-texto-claro: #6B4226;
            --cor-border: #E8D5C0;
            --cor-destaque: #8B4513;
            --espacamento: 40px;
        }

        .secao-wrapper {
            background-color: var(--cor-primaria);
            padding: 80px 20px 140px;
            font-family: 'Sora', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .secao-container {
            max-width: 1200px;
            margin: 0 auto;
        }

        .secao-titulo {
            font-size: 48px;
            font-weight: 700;
            text-align: center;
            color: var(--cor-texto);
            margin: 0 0 20px 0;
            letter-spacing: -0.5px;
        }

        .secao-subtitulo {
            font-size: 16px;
            color: var(--cor-texto-claro);
            text-align: center;
            margin: 0 0 60px 0;
            font-weight: 400;
            max-width: 780px;
            margin-left: auto;
            margin-right: auto;
            line-height: 1.8;
        }

        .secao-cards {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
            margin-top: 40px;
        }

        .secao-card {
            background: white;
            border-radius: 12px;
            padding: 40px;
            box-shadow: 0 2px 8px rgba(139, 69, 19, 0.08);
            transition: all 0.3s ease;
            border: 1px solid var(--cor-border);
        }

        .secao-card:hover {
            box-shadow: 0 8px 24px rgba(139, 69, 19, 0.14);
            transform: translateY(-4px);
        }

        .secao-card-tag {
            font-size: 12px;
            font-weight: 600;
            color: #8B4513;
            text-transform: uppercase;
            letter-spacing: 0.8px;
            margin-bottom: 16px;
        }

        .secao-card-titulo {
            font-size: 24px;
            font-weight: 700;
            color: var(--cor-texto);
            margin: 0 0 16px 0;
        }

        .secao-card-texto {
            font-size: 14px;
            color: var(--cor-texto-claro);
            line-height: 1.7;
            margin: 0 0 16px 0;
        }

        .secao-card-destaque {
            display: flex;
            flex-direction: column;
            gap: 12px;
            margin-top: 24px;
            padding-top: 24px;
            border-top: 1px solid var(--cor-border);
        }

        .destaque-item {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .destaque-icone {
            font-size: 20px;
            flex-shrink: 0;
        }

        .destaque-texto {
            font-size: 14px;
            color: var(--cor-texto-claro);
            font-weight: 500;
        }

        .secao-card-plataformas {
            display: flex;
            gap: 12px;
            margin-top: 24px;
            padding-top: 24px;
            border-top: 1px solid var(--cor-border);
            flex-wrap: wrap;
        }

        .plataforma-item {
            background: #FFF0E0;
            border: 1px solid #E8D5C0;
            border-radius: 8px;
            padding: 12px 20px;
            flex: 1;
            min-width: 120px;
            text-align: center;
        }

        .plataforma-nome {
            font-size: 15px;
            font-weight: 600;
            color: #8B4513;
        }

        @media (max-width: 768px) {
            .secao-titulo {
                font-size: 32px;
            }

            .secao-wrapper {
                padding: 50px 20px;
            }

            .secao-card {
                padding: 28px;
            }

            .secao-cards {
                gap: 20px;
            }
        }
    `;

  shadowRoot.appendChild(style);
})();
