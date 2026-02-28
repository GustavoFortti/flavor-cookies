/** Pequenas utilidades (não expostas como módulo, só no escopo global) */
window.__dashUtils = window.__dashUtils || {};
window.__dashUtils.waitForEl = function(selector, timeoutMs = 8000) {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const tick = () => {
      const el = document.querySelector(selector);
      if (el) return resolve(el);
      if (Date.now() - start > timeoutMs) return reject(new Error("Timeout aguardando: " + selector));
      requestAnimationFrame(tick);
    };
    tick();
  });
};
window.__dashUtils.safeOn = function(el, evt, handler) {
  if (!el) return;
  el.addEventListener(evt, handler);
};

(function() {
  const container = document.getElementById('dashboard-container');
  if (!container) {
    console.warn("[dashboard] Não encontrei #dashboard-container. Crie <div id='dashboard-container'></div> na página.");
    return;
  }

  // CSS base do wrapper + estilo do dashboard hospitalar - CONSOLIDADO COM VERDE
  const style = document.createElement('style');
  style.textContent = `
    /* ============================================
    DASHBOARD HOSPITALAR - ESTILOS CONSOLIDADOS - VERDE
    ============================================ */

    * {
      box-sizing: border-box;
    }

    html, body, .dashboard-wrapper {
      width: 100%;
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    /* ====== TIPOGRAFIA & BASE ====== */
    body, .dashboard-wrapper {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
      line-height: 1.6;
      color: #e6f5e8;
    }

    /* ====== WRAPPER PRINCIPAL COM PADDING AUMENTADO ====== */
    #hospital-dashboard-wrapper {
      font-family: 'Sora', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: linear-gradient(135deg, #0d1f0e 0%, #12301a 50%, #0a1a0c 100%);
      padding: 140px 20px;
      min-height: auto;
      margin: 0;
      box-sizing: border-box;
      width: 100%;
    }

    /* ============================================
      HEADER
      ============================================ */

    #hospital-dashboard-wrapper .dashboard-header {
      max-width: 1400px;
      margin: 0 auto 30px;
      text-align: center;
      margin-bottom: 48px;
      padding-bottom: 32px;
      border-bottom: 1px solid rgba(102, 187, 106, 0.1);
    }

    #hospital-dashboard-wrapper .dashboard-header h1 {
      font-size: 3rem;
      font-weight: 700;
      color: #ffffff;
      margin: 0 0 15px 0;
      letter-spacing: -0.5px;
      background: linear-gradient(135deg, #e0e0e0 0%, #66bb6a 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    #hospital-dashboard-wrapper .dashboard-header p {
      font-size: 1rem;
      color: #a0a0a0;
      margin: 0 0 25px 0;
      font-weight: 400;
      max-width: 900px;
      margin: 0 auto 28px auto;
      text-align: center;
      line-height: 1.7;
      text-wrap: balance;
    }

    /* ============================================
      TOGGLE SWITCH / SEGMENTED CONTROL
      ============================================ */

    #hospital-dashboard-wrapper .view-toggle {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 15px;
      margin-bottom: 40px;
    }

    #hospital-dashboard-wrapper .toggle-container {
      display: inline-flex;
      gap: 8px;
      padding: 6px;
      border-radius: 12px;
      background: rgba(15, 31, 20, 0.7);
      border: 1px solid rgba(102, 187, 106, 0.15);
      box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.3);
    }

    #hospital-dashboard-wrapper .toggle-btn {
      padding: 10px 16px;
      border: 1px solid transparent;
      background: transparent;
      color: rgba(230, 236, 245, 0.75);
      border-radius: 10px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      font-family: 'Sora', sans-serif;
      display: flex;
      align-items: center;
      gap: 8px;
      user-select: none;
      white-space: nowrap;
    }

    #hospital-dashboard-wrapper .toggle-btn:hover {
      color: rgba(230, 236, 245, 0.95);
      background: rgba(50, 150, 80, 0.2);
    }

    #hospital-dashboard-wrapper .toggle-btn.active {
      background: linear-gradient(135deg, rgba(102, 187, 106, 0.25) 0%, rgba(67, 160, 71, 0.15) 100%);
      border-color: rgba(165, 214, 167, 0.4);
      color: #ffffff;
      box-shadow: 0 4px 12px rgba(102, 187, 106, 0.15);
    }

    #hospital-dashboard-wrapper .toggle-btn i {
      font-size: 16px;
    }

    /* ============================================
      WINDOW CONTAINER
      ============================================ */

    #hospital-dashboard-wrapper .window-container {
      max-width: 1400px;
      margin: 0 auto;
      background: linear-gradient(135deg, rgba(15, 31, 20, 0.8) 0%, rgba(10, 26, 15, 0.7) 100%);
      border-radius: 16px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(102, 187, 106, 0.1);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      border: 1px solid rgba(102, 187, 106, 0.15);
      backdrop-filter: blur(10px);
      margin-bottom: 40px;
    }

    #hospital-dashboard-wrapper .window-titlebar {
      background: linear-gradient(to bottom, rgba(46, 125, 50, 0.3), rgba(27, 94, 32, 0.2));
      padding: 15px 20px;
      border-bottom: 1px solid rgba(102, 187, 106, 0.1);
      display: flex;
      align-items: center;
      gap: 12px;
      min-height: 50px;
      justify-content: space-between;
    }

    #hospital-dashboard-wrapper .window-title {
      flex: 1;
      text-align: center;
      font-size: 13px;
      font-weight: 600;
      color: rgba(200, 255, 210, 0.9);
      user-select: none;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    #hospital-dashboard-wrapper .spacer {
      width: 60px;
    }

    #hospital-dashboard-wrapper .window-content {
      flex: 1;
      overflow-y: auto;
      max-height: 900px;
      background: linear-gradient(135deg, rgba(15, 31, 20, 0.8) 0%, rgba(10, 26, 15, 0.8) 100%);
      padding: 28px;
    }

    /* WINDOW BUTTONS */

    #hospital-dashboard-wrapper .window-buttons {
      display: flex;
      gap: 10px;
      align-items: center;
    }

    #hospital-dashboard-wrapper .window-btn {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      border: none;
      cursor: pointer;
      transition: all 0.2s ease;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 2px 4px rgba(0, 0, 0, 0.3);
      position: relative;
      font-size: 0;
    }

    #hospital-dashboard-wrapper .window-btn:hover {
      transform: scale(1.15);
    }

    #hospital-dashboard-wrapper .window-btn:active {
      transform: scale(0.9);
    }

    #hospital-dashboard-wrapper .btn-close {
      background: linear-gradient(135deg, #ff5f56 0%, #ff3b30 100%);
    }

    #hospital-dashboard-wrapper .btn-minimize {
      background: linear-gradient(135deg, #ffbd2e 0%, #ffa500 100%);
    }

    #hospital-dashboard-wrapper .btn-maximize {
      background: linear-gradient(135deg, #66bb6a 0%, #43a047 100%);
    }

    /* ============================================
      VIEWS & CONTENT
      ============================================ */

    #hospital-dashboard-wrapper .dashboard-view {
      display: none;
    }

    #hospital-dashboard-wrapper .dashboard-view.active {
      display: block;
      animation: fadeIn 0.4s ease;
    }

    #hospital-dashboard-wrapper .smart-home-content {
      background: transparent;
      padding: 0;
    }

    #hospital-dashboard-wrapper #dashboard-wrapper {
      font-family: 'Sora', sans-serif;
      color: #b0bec5;
      padding: 0;
      margin: 0;
    }

    #hospital-dashboard-wrapper .dashboard-container {
      max-width: 100%;
      margin: 0;
    }

    /* ====== CASE CARD (DENTRO DA JANELA) ====== */
    #hospital-dashboard-wrapper .case-card {
      background: transparent;
      border: none;
      border-radius: 0;
      padding: 0;
      color: #e6f5e8;
      box-shadow: none;
      backdrop-filter: none;
      transition: none;
    }

    #hospital-dashboard-wrapper .case-card .case-title {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 20px;
      font-weight: 700;
      margin: 0 0 16px 0;
      color: #e0e0e0;
    }

    #hospital-dashboard-wrapper .case-card .badge {
      display: inline-block;
      padding: 4px 10px;
      background: rgba(102, 187, 106, 0.15);
      color: #81c784;
      border-radius: 6px;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      border: 1px solid rgba(102, 187, 106, 0.3);
    }

    #hospital-dashboard-wrapper .case-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
      margin: 20px 0;
    }

    #hospital-dashboard-wrapper .case-item {
      background: rgba(20, 50, 30, 0.4);
      padding: 20px;
      border-radius: 8px;
      border: 1px solid rgba(102, 187, 106, 0.2);
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
      transition: all 0.3s ease;
    }

    #hospital-dashboard-wrapper .case-item:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 20px rgba(102, 187, 106, 0.15);
      border-color: rgba(102, 187, 106, 0.4);
      background: rgba(20, 50, 30, 0.6);
    }

    #hospital-dashboard-wrapper .case-item h4 {
      font-size: 15px;
      font-weight: 700;
      color: #66bb6a;
      margin: 0 0 10px 0;
    }

    #hospital-dashboard-wrapper .case-item p {
      font-size: 13px;
      color: #a0a0a0;
      line-height: 1.6;
      margin: 0;
    }

    #hospital-dashboard-wrapper .case-footnote {
      background: rgba(20, 50, 30, 0.3);
      padding: 12px 16px;
      border-radius: 6px;
      font-size: 12px;
      color: #808fa0;
      line-height: 1.6;
      margin: 20px 0 0 0;
      border-left: 3px solid rgba(102, 187, 106, 0.5);
    }

    /* ============================================
      INPUTS & SELECTS
      ============================================ */

    #hospital-dashboard-wrapper select {
      padding: 10px 14px;
      border: 1px solid rgba(102, 187, 106, 0.3);
      border-radius: 6px;
      font-size: 13px;
      cursor: pointer;
      background: rgba(20, 50, 30, 0.6);
      color: #e0e0e0;
      font-weight: 500;
      transition: all 0.3s ease;
      font-family: 'Sora', sans-serif;
    }

    #hospital-dashboard-wrapper select:hover {
      border-color: rgba(102, 187, 106, 0.6);
      background: rgba(20, 50, 30, 0.8);
    }

    #hospital-dashboard-wrapper select:focus {
      outline: none;
      border-color: #66bb6a;
      background: rgba(20, 50, 30, 0.9);
      box-shadow: 0 0 0 3px rgba(102, 187, 106, 0.2);
    }

    #hospital-dashboard-wrapper select option {
      background: #0d1f0e;
      color: #e0e0e0;
    }

    /* ============================================
      TABS
      ============================================ */

    #hospital-dashboard-wrapper .tabs-container {
      display: flex;
      gap: 10px;
      margin-bottom: 30px;
      flex-wrap: wrap;
      border-bottom: 1px solid rgba(102, 187, 106, 0.1);
      padding-bottom: 15px;
    }

    #hospital-dashboard-wrapper .tab-btn {
      padding: 12px 18px;
      background: transparent;
      border: 1px solid rgba(102, 187, 106, 0.2);
      border-radius: 6px;
      cursor: pointer;
      font-size: 13px;
      font-weight: 600;
      color: #808fa0;
      transition: all 0.3s ease;
      white-space: nowrap;
      font-family: 'Sora', sans-serif;
    }

    #hospital-dashboard-wrapper .tab-btn:hover {
      border-color: rgba(102, 187, 106, 0.5);
      color: #b0bec5;
      background: rgba(102, 187, 106, 0.05);
    }

    #hospital-dashboard-wrapper .tab-btn.active {
      background: rgba(102, 187, 106, 0.2);
      color: #66bb6a;
      border-color: #66bb6a;
      box-shadow: 0 0 20px rgba(102, 187, 106, 0.2);
    }

    #hospital-dashboard-wrapper .tabs-content {
      display: none;
    }

    #hospital-dashboard-wrapper .tabs-content.active {
      display: block;
      animation: fadeIn 0.3s ease;
    }

    /* ============================================
      METRICS & CARDS
      ============================================ */

    #hospital-dashboard-wrapper .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }

    #hospital-dashboard-wrapper .metric-card {
      background: rgba(20, 50, 30, 0.4);
      padding: 24px;
      border-radius: 10px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
      transition: all 0.3s ease;
      border: 1px solid rgba(102, 187, 106, 0.2);
      border-left: 4px solid #66bb6a;
      backdrop-filter: blur(10px);
    }

    #hospital-dashboard-wrapper .metric-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 12px 30px rgba(102, 187, 106, 0.25);
      border-color: rgba(102, 187, 106, 0.4);
      background: rgba(20, 50, 30, 0.6);
    }

    #hospital-dashboard-wrapper .metric-label {
      font-size: 11px;
      color: #808fa0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-weight: 600;
      margin: 0 0 10px 0;
    }

    #hospital-dashboard-wrapper .metric-value {
      font-size: 36px;
      font-weight: 700;
      background: linear-gradient(135deg, #66bb6a 0%, #81c784 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin: 0 0 10px 0;
    }

    #hospital-dashboard-wrapper .metric-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    #hospital-dashboard-wrapper .metric-target {
      font-size: 12px;
      color: #606f7f;
      margin: 0;
    }

    #hospital-dashboard-wrapper .metric-badge {
      display: inline-block;
      padding: 4px 10px;
      background: rgba(102, 187, 106, 0.2);
      color: #66bb6a;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 600;
      margin: 0;
      border: 1px solid rgba(102, 187, 106, 0.3);
    }

    /* ============================================
      CHARTS
      ============================================ */

    #hospital-dashboard-wrapper .chart-section {
      background: rgba(20, 50, 30, 0.4);
      padding: 25px;
      border-radius: 10px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
      margin-bottom: 30px;
      border: 1px solid rgba(102, 187, 106, 0.2);
      backdrop-filter: blur(10px);
    }

    #hospital-dashboard-wrapper .chart-title {
      font-size: 16px;
      font-weight: 700;
      color: #e0e0e0;
      margin: 0 0 20px 0;
    }

    #hospital-dashboard-wrapper .chart-container {
      position: relative;
      height: 280px;
    }

    /* ============================================
      FOOTER
      ============================================ */

    #hospital-dashboard-wrapper .footer {
      text-align: center;
      padding: 20px;
      color: #606f7f;
      font-size: 12px;
      margin: 20px 0 0 0;
      border-top: 1px solid rgba(102, 187, 106, 0.1);
    }

    /* ============================================
      ANIMATIONS
      ============================================ */

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* ============================================
      SCROLLBAR STYLING
      ============================================ */
    #hospital-dashboard-wrapper .window-content::-webkit-scrollbar {
      width: 8px;
    }

    #hospital-dashboard-wrapper .window-content::-webkit-scrollbar-track {
      background: rgba(20, 35, 25, 0.3);
    }

    #hospital-dashboard-wrapper .window-content::-webkit-scrollbar-thumb {
      background: rgba(102, 187, 106, 0.3);
      border-radius: 4px;
    }

    #hospital-dashboard-wrapper .window-content::-webkit-scrollbar-thumb:hover {
      background: rgba(102, 187, 106, 0.5);
    }

    /* ============================================
      MEDIA QUERIES - RESPONSIVO
      ============================================ */

    @media (max-width: 768px) {
      #hospital-dashboard-wrapper {
        padding: 100px 15px;
      }

      #hospital-dashboard-wrapper .dashboard-header h1 {
        font-size: 2rem;
      }

      #hospital-dashboard-wrapper .dashboard-header {
        margin-bottom: 32px;
        padding-bottom: 24px;
      }

      #hospital-dashboard-wrapper .metrics-grid {
        grid-template-columns: 1fr;
      }

      #hospital-dashboard-wrapper .chart-container {
        height: 200px;
      }

      #hospital-dashboard-wrapper .window-content {
        max-height: none;
        padding: 20px;
      }

      #hospital-dashboard-wrapper .tabs-container {
        gap: 8px;
      }

      #hospital-dashboard-wrapper .tab-btn {
        padding: 10px 14px;
        font-size: 12px;
      }

      #hospital-dashboard-wrapper .toggle-container {
        flex-direction: column;
        width: 100%;
      }

      #hospital-dashboard-wrapper .toggle-btn {
        width: 100%;
        justify-content: center;
        padding: 8px 12px;
        font-size: 13px;
      }

      #hospital-dashboard-wrapper .case-grid {
        grid-template-columns: 1fr;
        gap: 12px;
      }

      #hospital-dashboard-wrapper .case-item {
        padding: 14px;
      }
    }
  `
  
  container.appendChild(style);

  // Expor container para os outros scripts (compatível com o seu código original)
  window.dashboardContainer = container;
})();
