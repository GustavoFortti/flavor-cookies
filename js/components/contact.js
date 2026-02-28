// ==================== CONTACT COMPONENT ====================
class ContactComponent extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
    }

    handleSubmit(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = {
            nome: formData.get('nome'),
            email: formData.get('email'),
            telefone: formData.get('telefone'),
            assunto: formData.get('assunto'),
            mensagem: formData.get('mensagem')
        };

        if (!data.nome || !data.email || !data.assunto || !data.mensagem) {
            alert('Por favor, preencha todos os campos obrigatórios');
            return;
        }

        this.mostrarMensagem('Email seria enviado! (Integração necessária)', 'success');
        this.resetarFormulario();
    }

    mostrarMensagem(texto, tipo) {
        const messageDiv = this.shadowRoot.querySelector('.message');
        if (messageDiv) {
            messageDiv.textContent = texto;
            messageDiv.className = `message ${tipo}`;
            messageDiv.style.display = 'block';
            setTimeout(() => {
                messageDiv.style.display = 'none';
            }, 5000);
        }
    }

    resetarFormulario() {
        const form = this.shadowRoot.querySelector('form');
        if (form) form.reset();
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
                background: #f5f5f5;
                min-height: 100vh;
                padding: 60px 20px;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            }

            .container {
                max-width: 700px;
                margin: 0 auto;
                padding: 60px 0px;
            }

            .header {
                text-align: center;
                margin-bottom: 50px;
            }

            .header h1 {
                font-size: 48px;
                color: #333;
                font-weight: 700;
                margin-bottom: 15px;
                letter-spacing: -0.5px;
            }

            .header p {
                font-size: 16px;
                color: #666;
                font-weight: 400;
            }

            .form-container {
                background: #ffffff;
                border-radius: 12px;
                padding: 40px;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
                border: 1px solid #e0e0e0;
            }

            .form-group {
                margin-bottom: 25px;
            }

            label {
                display: block;
                margin-bottom: 8px;
                color: #333;
                font-size: 14px;
                font-weight: 500;
            }

            .required {
                color: #FF6B6B;
            }

            input[type="text"],
            input[type="email"],
            input[type="tel"],
            textarea {
                width: 100%;
                padding: 12px 15px;
                border: 1px solid #e0e0e0;
                border-radius: 8px;
                background: #ffffff;
                color: #333;
                font-family: inherit;
                font-size: 14px;
                transition: all 0.3s ease;
            }

            input[type="text"]::placeholder,
            input[type="email"]::placeholder,
            input[type="tel"]::placeholder,
            textarea::placeholder {
                color: #999;
            }

            input[type="text"]:focus,
            input[type="email"]:focus,
            input[type="tel"]:focus,
            textarea:focus {
                outline: none;
                border-color: #333;
                background: #ffffff;
                box-shadow: 0 0 0 3px rgba(51, 51, 51, 0.08);
            }

            textarea {
                resize: vertical;
                min-height: 150px;
            }

            .form-row {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 20px;
            }

            .submit-btn {
                width: 100%;
                padding: 14px 30px;
                background: linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%);
                color: #FFFFFF;
                border: 1px solid #3B82F6;
                border-radius: 8px;
                font-size: 16px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                margin-top: 30px;
                box-shadow: 0 2px 8px rgba(59, 130, 246, 0.25);
            }

            .submit-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 24px rgba(59, 130, 246, 0.35);
                background: linear-gradient(135deg, #60A5FA 0%, #2563EB 100%);
            }

            .message {
                padding: 15px 20px;
                border-radius: 8px;
                margin-bottom: 20px;
                display: none;
                font-size: 14px;
                font-weight: 500;
            }

            .message.success {
                background: rgba(34, 197, 94, 0.15);
                color: #22C55E;
                border: 1px solid rgba(34, 197, 94, 0.3);
            }

            .message.error {
                background: rgba(239, 68, 68, 0.15);
                color: #EF4444;
                border: 1px solid rgba(239, 68, 68, 0.3);
            }

            @media (max-width: 768px) {
                .header h1 {
                    font-size: 32px;
                }

                .form-container {
                    padding: 30px 20px;
                }

                .form-row {
                    grid-template-columns: 1fr;
                }
            }
        `;

        const template = document.createElement('template');
        template.innerHTML = `
            <div class="container">
                <div class="header">
                    <h1>Contate-nos</h1>
                    <p>Estamos prontos para transformar seus dados em inteligência estratégica</p>
                </div>

                <div class="form-container">
                    <div class="message"></div>
                    
                    <form id="contactForm">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="nome">Nome <span class="required">*</span></label>
                                <input type="text" id="nome" name="nome" placeholder="Seu nome completo" required>
                            </div>
                            <div class="form-group">
                                <label for="email">Email <span class="required">*</span></label>
                                <input type="email" id="email" name="email" placeholder="seu@email.com" required>
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label for="telefone">Telefone</label>
                                <input type="tel" id="telefone" name="telefone" placeholder="(11) 99999-9999">
                            </div>
                            <div class="form-group">
                                <label for="assunto">Assunto <span class="required">*</span></label>
                                <input type="text" id="assunto" name="assunto" placeholder="Assunto da mensagem" required>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="mensagem">Mensagem <span class="required">*</span></label>
                            <textarea id="mensagem" name="mensagem" placeholder="Descreva sua solicitação..." required></textarea>
                        </div>

                        <button type="submit" class="submit-btn">Enviar Mensagem</button>
                    </form>
                </div>
            </div>
        `;

        this.shadowRoot.appendChild(style);
        this.shadowRoot.appendChild(template.content.cloneNode(true));

        const form = this.shadowRoot.querySelector('#contactForm');
        form.addEventListener('submit', (e) => this.handleSubmit(e));
    }
}

customElements.define('contact-component', ContactComponent);
