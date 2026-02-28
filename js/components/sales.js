// ==================== COMO PEDIR COMPONENT ====================
class SalesCTAComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });

    this.WHATSAPP_NUMBER = this.getAttribute('whatsapp') || '5500000000000';
  }

  connectedCallback() {
    this.render();
    this.bindEvents();
  }

  buildWhatsAppLink() {
    const msg = encodeURIComponent(
      "Olá! Gostaria de fazer um pedido de cookies. Pode me ajudar?"
    );
    return `https://wa.me/${this.WHATSAPP_NUMBER}?text=${msg}`;
  }

  bindEvents() {
    const waBtn = this.shadowRoot.querySelector('#ctaWhatsapp');
    const ifoodBtn = this.shadowRoot.querySelector('#ctaIfood');
    const anotaaiBtn = this.shadowRoot.querySelector('#ctaAnotaai');

    if (waBtn) {
      waBtn.addEventListener('click', () => {
        window.open(this.buildWhatsAppLink(), '_blank', 'noopener,noreferrer');
      });
    }

    if (ifoodBtn) {
      ifoodBtn.addEventListener('click', () => {
        window.open('https://www.ifood.com.br', '_blank', 'noopener,noreferrer');
      });
    }

    if (anotaaiBtn) {
      anotaaiBtn.addEventListener('click', () => {
        window.open('https://www.anotaai.com', '_blank', 'noopener,noreferrer');
      });
    }
  }

  render() {
    const style = document.createElement('style');
    style.textContent = `
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      :host {
        display: block;
        font-family: 'Sora', -apple-system, BlinkMacSystemFont, sans-serif;
        background: #ffffff;
        color: #2C1A0E;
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

      .header h2 {
        font-size: 48px;
        line-height: 1.15;
        letter-spacing: -0.5px;
        margin-bottom: 16px;
        color: #2C1A0E;
        font-weight: 700;
      }

      .header p {
        max-width: 620px;
        margin: 0 auto;
        font-size: 16px;
        line-height: 1.6;
        color: #6B4226;
        font-weight: 400;
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 24px;
        margin-bottom: 60px;
        width: 100%;
      }

      .card {
        background: #FFF8F0;
        border: 1px solid #E8D5C0;
        border-radius: 12px;
        padding: 36px;
        box-shadow: 0 2px 8px rgba(139, 69, 19, 0.06);
        transition: all 0.3s ease;
      }

      .card:hover {
        box-shadow: 0 8px 24px rgba(139, 69, 19, 0.12);
        transform: translateY(-4px);
        border-color: #D2691E;
      }

      .step {
        display: flex;
        gap: 16px;
        align-items: flex-start;
      }

      .badge {
        flex: 0 0 auto;
        width: 44px;
        height: 44px;
        border-radius: 10px;
        display: grid;
        place-items: center;
        font-weight: 700;
        color: #ffffff;
        background: linear-gradient(135deg, #D2691E 0%, #8B4513 100%);
        box-shadow: 0 4px 12px rgba(210, 105, 30, 0.25);
        font-size: 18px;
        flex-shrink: 0;
      }

      .step h3 {
        font-size: 17px;
        margin-bottom: 8px;
        color: #2C1A0E;
        font-weight: 600;
        line-height: 1.3;
      }

      .step p {
        font-size: 14px;
        line-height: 1.65;
        color: #6B4226;
      }

      .cta {
        background: linear-gradient(135deg, #2C1A0E 0%, #3E1C00 100%);
        border-radius: 16px;
        padding: 56px 40px;
        text-align: center;
      }

      .cta h3 {
        font-size: 32px;
        margin-bottom: 14px;
        color: #ffffff;
        font-weight: 700;
      }

      .cta p {
        font-size: 16px;
        line-height: 1.6;
        color: #C4956A;
        max-width: 600px;
        margin: 0 auto 36px auto;
        font-weight: 400;
      }

      .actions {
        display: flex;
        gap: 14px;
        justify-content: center;
        flex-wrap: wrap;
        margin-bottom: 20px;
      }

      .btn {
        border: none;
        border-radius: 10px;
        padding: 14px 28px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        font-size: 15px;
        font-family: 'Sora', sans-serif;
        letter-spacing: 0.3px;
      }

      .btn:hover {
        transform: translateY(-2px);
      }

      .btn.whatsapp {
        background: #25D366;
        color: #ffffff;
        box-shadow: 0 4px 14px rgba(37, 211, 102, 0.30);
      }

      .btn.whatsapp:hover {
        background: #1DAE55;
        box-shadow: 0 8px 20px rgba(37, 211, 102, 0.40);
      }

      .btn.ifood {
        background: #EA1D2C;
        color: #ffffff;
        box-shadow: 0 4px 14px rgba(234, 29, 44, 0.30);
      }

      .btn.ifood:hover {
        background: #C51624;
        box-shadow: 0 8px 20px rgba(234, 29, 44, 0.40);
      }

      .btn.anotaai {
        background: #F7941D;
        color: #ffffff;
        box-shadow: 0 4px 14px rgba(247, 148, 29, 0.30);
      }

      .btn.anotaai:hover {
        background: #D97F10;
        box-shadow: 0 8px 20px rgba(247, 148, 29, 0.40);
      }

      .micro {
        font-size: 13px;
        color: #7A5C40;
        font-weight: 500;
      }

      @media (max-width: 768px) {
        :host {
          padding: 50px 0;
        }

        .container {
          padding: 0 20px;
        }

        .header h2 {
          font-size: 32px;
          margin-bottom: 12px;
        }

        .header p {
          font-size: 14px;
        }

        .header {
          margin-bottom: 40px;
        }

        .grid {
          grid-template-columns: 1fr;
          gap: 16px;
          margin-bottom: 40px;
        }

        .card {
          padding: 24px;
        }

        .cta {
          padding: 36px 24px;
        }

        .cta h3 {
          font-size: 26px;
        }

        .cta p {
          font-size: 14px;
          margin-bottom: 28px;
        }

        .actions {
          gap: 10px;
          flex-direction: column;
          align-items: center;
        }

        .btn {
          padding: 14px 24px;
          font-size: 14px;
          width: 100%;
          max-width: 300px;
        }
      }
    `;

    const template = document.createElement('template');
    template.innerHTML = `
      <div class="container">
        <div class="header">
          <h2>Como fazer seu pedido</h2>
          <p>
            Pedir seus cookies favoritos é simples e rápido.
            Escolha a plataforma de sua preferência e receba na sua porta!
          </p>
        </div>

        <div class="grid">
          <div class="card">
            <div class="step">
              <div class="badge">1</div>
              <div>
                <h3>Escolha seus sabores</h3>
                <p>
                  Navegue pelo cardápio e escolha entre os nossos sabores artesanais.
                  Cada cookie é feito com ingredientes selecionados.
                </p>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="step">
              <div class="badge">2</div>
              <div>
                <h3>Faça seu pedido online</h3>
                <p>
                  Acesse a Flavor Cookies pelo iFood ou Anota Aí e finalize
                  seu pedido de forma rápida e segura.
                </p>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="step">
              <div class="badge">3</div>
              <div>
                <h3>Receba quentinho em casa</h3>
                <p>
                  Seu pedido é preparado com carinho e entregue via delivery
                  para você aproveitar no conforto da sua casa.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="cta">
          <h3>Pronto para pedir?</h3>
          <p>
            Escolha a plataforma que preferir ou fale diretamente com a gente pelo WhatsApp.
            Estamos prontos para adoçar o seu dia!
          </p>

          <div class="actions">
            <button class="btn whatsapp" id="ctaWhatsapp">💬 WhatsApp</button>
            <button class="btn ifood" id="ctaIfood">🛵 iFood</button>
            <button class="btn anotaai" id="ctaAnotaai">📱 Anota Aí</button>
          </div>

          <div class="micro">
            Entrega rápida • Cookies fresquinhos • Atendimento com carinho
          </div>
        </div>
      </div>
    `;

    this.shadowRoot.appendChild(style);
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }
}

customElements.define('sales-cta-component', SalesCTAComponent);
