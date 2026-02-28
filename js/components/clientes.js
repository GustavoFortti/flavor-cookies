// ==================== CLIENTES COMPONENT ====================
(function() {
    const container = document.getElementById('secao-clientes');
    const shadowRoot = container.attachShadow({ mode: 'open' });
    
    shadowRoot.innerHTML = `
        <div class="clientes-wrapper">
            <div class="clientes-container">
                <h1 class="clientes-titulo">Alguns dos Nossos Clientes</h1>
                <p class="clientes-subtitulo">Empresas que confiam em nossa atuação e relacionamento no agronegócio.</p>
                
                <div class="clientes-grid">
                    <div class="cliente-card">
                        <div class="cliente-logo">
                            <img src="./assets/pommer.png" alt="Ovos Pommer" width="600" height="400">
                        </div>
                    </div>
                    <div class="cliente-card">
                        <div class="cliente-logo">
                            <img src="./assets/pommer.png" alt="Ovos Pommer" width="600" height="400">
                        </div>
                    </div>
                    <div class="cliente-card">
                        <div class="cliente-logo">
                            <img src="./assets/pommer.png" alt="Ovos Pommer" width="600" height="400">
                        </div>
                    </div>
               
                    
                </div>
            </div>
        </div>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        :host {
            --cor-primaria: #f5f5f5;
            --cor-texto: #333;
            --cor-texto-claro: #666;
            --cor-border: #e0e0e0;
            --cor-card: #ffffff;
            --espacamento: 40px;
        }
        
        .clientes-wrapper {
            background-color: var(--cor-primaria);
            padding: 80px 20px;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }
        
        .clientes-container {
            max-width: 1200px;
            margin: 0 auto;
        }
        
        .clientes-titulo {
            font-size: 48px;
            font-weight: 700;
            text-align: center;
            color: var(--cor-texto);
            margin: 0 0 20px 0;
            letter-spacing: -0.5px;
        }
        
        .clientes-subtitulo {
            font-size: 16px;
            color: var(--cor-texto-claro);
            text-align: center;
            margin: 0 0 60px 0;
            font-weight: 400;
        }
        
        .clientes-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 30px;
            align-items: center;
            justify-items: center;
        }
        
        .cliente-card {
            width: 100%;
            max-width: 320px;
            background: var(--cor-card);
            border-radius: 12px;
            padding: 40px 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            border: 1px solid var(--cor-border);
            cursor: pointer;
            min-height: 100px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }
        
        .cliente-card:hover {
            background: var(--cor-card);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
            transform: translateY(-4px);
            border-color: var(--cor-texto-claro);
        }
        
        .cliente-logo {
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .cliente-logo img {
            width: 90%;
            height: auto;
            object-fit: contain;
        }
        
        .cliente-logo svg {
            width: 100%;
            height: 100%;
            max-width: 220px;
        }
        
        @media (max-width: 768px) {
            .clientes-titulo {
                font-size: 32px;
                margin-bottom: 16px;
            }
            
            .clientes-subtitulo {
                font-size: 14px;
                margin-bottom: 40px;
            }
            
            .clientes-wrapper {
                padding: 40px 20px;
            }
            
            .clientes-grid {
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 20px;
            }
            
            .cliente-card {
                padding: 24px 16px;
                min-height: 120px;
            }
            
            .cliente-logo img {
                width: 85%;
            }
        }
    `;
    
    shadowRoot.appendChild(style);
})();