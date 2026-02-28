(function () {
  const container = window.dashboardContainer;
  if (!container) return;

  const SmartHome = {};
  let rendered = false;

  function ensureRendered() {
    const host = document.getElementById("smart-home-container");
    if (!host) return;

    if (!rendered) {
      host.innerHTML = `<header class="sh-header">
        <div class="status-bar">
          <div class="status-item">
            <span class="status-dot active"></span>
            <span>Sistema Normal</span>
          </div>

          <div class="status-item">
            <span class="timestamp" id="timestamp">00:00:00</span>
          </div>

        </div>
      </header>

      <div class="floorplan">
        <!-- SALA DE ESTAR -->
        <section class="room">
          <div class="room-header">
            <div class="room-title">
              <span class="room-icon">🛋️</span>
              Sala de Estar
            </div>
            <div class="room-status">
              <span class="indicator ok" id="indicator-sala"></span>
            </div>
          </div>

          <div class="sensors">
            <div class="sensor-card">
              <div class="sensor-label">Temperatura</div>
              <div class="sensor-value" id="temp-sala">22°C</div>
              <div class="sensor-unit">18-26°C</div>
              <div class="sensor-bar">
                <div class="sensor-bar-fill" style="width: 55%;"></div>
              </div>
            </div>

            <div class="sensor-card">
              <div class="sensor-label">Umidade</div>
              <div class="sensor-value" id="humid-sala">45%</div>
              <div class="sensor-unit">30-60%</div>
              <div class="sensor-bar">
                <div class="sensor-bar-fill" style="width: 50%;"></div>
              </div>
            </div>

            <div class="sensor-card">
              <div class="sensor-label">Iluminação</div>
              <div class="sensor-value" id="luz-sala">250</div>
              <div class="sensor-unit">lux</div>
              <div class="sensor-bar">
                <div class="sensor-bar-fill" style="width: 70%;"></div>
              </div>
            </div>

            <div class="sensor-card">
              <div class="sensor-label">CO₂</div>
              <div class="sensor-value" id="co2-sala">620</div>
              <div class="sensor-unit">ppm</div>
              <div class="sensor-bar">
                <div class="sensor-bar-fill" style="width: 40%;"></div>
              </div>
            </div>
          </div>
        </section>

        <!-- COZINHA -->
        <section class="room">
          <div class="room-header">
            <div class="room-title">
              <span class="room-icon">🍳</span>
              Cozinha
            </div>
            <div class="room-status">
              <span class="indicator ok" id="indicator-cozinha"></span>
            </div>
          </div>

          <div class="sensors">
            <div class="sensor-card">
              <div class="sensor-label">Gás</div>
              <div class="sensor-value" id="gas-cozinha">0.5</div>
              <div class="sensor-unit">m³/dia</div>
              <div class="sensor-bar">
                <div class="sensor-bar-fill" style="width: 30%;"></div>
              </div>
            </div>

            <div class="sensor-card">
              <div class="sensor-label">Fumaça</div>
              <div class="sensor-value" id="smoke-cozinha">12</div>
              <div class="sensor-unit">mg/m³</div>
              <div class="sensor-bar">
                <div class="sensor-bar-fill" style="width: 25%;"></div>
              </div>
            </div>

            <div class="sensor-card">
              <div class="sensor-label">Temperatura</div>
              <div class="sensor-value" id="temp-cozinha">24°C</div>
              <div class="sensor-unit">18-26°C</div>
              <div class="sensor-bar">
                <div class="sensor-bar-fill" style="width: 65%;"></div>
              </div>
            </div>

            <div class="sensor-card">
              <div class="sensor-label">Água Quente</div>
              <div class="sensor-value" id="agua-cozinha">52°C</div>
              <div class="sensor-unit">40-60°C</div>
              <div class="sensor-bar">
                <div class="sensor-bar-fill" style="width: 60%;"></div>
              </div>
            </div>
          </div>
        </section>

        <!-- QUARTO -->
        <section class="room">
          <div class="room-header">
            <div class="room-title">
              <span class="room-icon">🛏️</span>
              Quarto Principal
            </div>
            <div class="room-status">
              <span class="indicator ok" id="indicator-quarto"></span>
            </div>
          </div>

          <div class="sensors">
            <div class="sensor-card">
              <div class="sensor-label">Temperatura</div>
              <div class="sensor-value" id="temp-quarto">20°C</div>
              <div class="sensor-unit">18-26°C</div>
              <div class="sensor-bar">
                <div class="sensor-bar-fill" style="width: 40%;"></div>
              </div>
            </div>

            <div class="sensor-card">
              <div class="sensor-label">Umidade</div>
              <div class="sensor-value" id="humid-quarto">48%</div>
              <div class="sensor-unit">30-60%</div>
              <div class="sensor-bar">
                <div class="sensor-bar-fill" style="width: 55%;"></div>
              </div>
            </div>

            <div class="sensor-card">
              <div class="sensor-label">Movimento</div>
              <div class="sensor-value" id="motion-quarto">SIM</div>
              <div class="sensor-unit">Detectado</div>
              <div class="sensor-bar">
                <div class="sensor-bar-fill" style="width: 100%;"></div>
              </div>
            </div>

            <div class="sensor-card">
              <div class="sensor-label">Iluminação</div>
              <div class="sensor-value" id="luz-quarto">0</div>
              <div class="sensor-unit">lux</div>
              <div class="sensor-bar">
                <div class="sensor-bar-fill" style="width: 5%;"></div>
              </div>
            </div>
          </div>
        </section>

        <!-- BANHEIRO -->
        <section class="room">
          <div class="room-header">
            <div class="room-title">
              <span class="room-icon">🚿</span>
              Banheiro
            </div>
            <div class="room-status">
              <span class="indicator ok" id="indicator-banheiro"></span>
            </div>
          </div>

          <div class="sensors">
            <div class="sensor-card">
              <div class="sensor-label">Água</div>
              <div class="sensor-value" id="agua-banheiro">85</div>
              <div class="sensor-unit">L/dia</div>
              <div class="sensor-bar">
                <div class="sensor-bar-fill" style="width: 45%;"></div>
              </div>
            </div>

            <div class="sensor-card">
              <div class="sensor-label">Umidade</div>
              <div class="sensor-value" id="humid-banheiro">62%</div>
              <div class="sensor-unit">30-60%</div>
              <div class="sensor-bar">
                <div class="sensor-bar-fill" style="width: 72%;"></div>
              </div>
            </div>

            <div class="sensor-card">
              <div class="sensor-label">Temperatura</div>
              <div class="sensor-value" id="temp-banheiro">23°C</div>
              <div class="sensor-unit">18-26°C</div>
              <div class="sensor-bar">
                <div class="sensor-bar-fill" style="width: 58%;"></div>
              </div>
            </div>

            <div class="sensor-card">
              <div class="sensor-label">Movimento</div>
              <div class="sensor-value" id="motion-banheiro">NÃO</div>
              <div class="sensor-unit">Detectado</div>
              <div class="sensor-bar">
                <div class="sensor-bar-fill" style="width: 0%;"></div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section class="control-panel control-panel--mt">
        <div class="control-title">
          <span>🔋</span>
          Consumo Total
        </div>

        <div class="total-grid">
          <div class="sensor-card">
            <div class="sensor-label">Energia Elétrica</div>
            <div class="sensor-value" id="total-energia">12.5</div>
            <div class="sensor-unit">kWh/dia</div>
          </div>

          <div class="sensor-card">
            <div class="sensor-label">Consumo Água</div>
            <div class="sensor-value" id="total-agua">180</div>
            <div class="sensor-unit">L/dia</div>
          </div>

          <div class="sensor-card">
            <div class="sensor-label">Status Geral</div>
            <div class="sensor-value sensor-value--ok">NORMAL</div>
            <div class="sensor-unit">Todos os sistemas OK</div>
          </div>
        </div>
      </section>

      `;
      // CSS da Casa Inteligente com paleta unificada
      const style = document.createElement("style");
      style.textContent =`
        :root {
          --primary-accent: #3b82f6;
          --primary-accent-light: rgba(59, 130, 246, 0.15);
          --primary-accent-subtle: rgba(59, 130, 246, 0.08);
          --accent-green: #10b981;
          --accent-orange: #f59e0b;
          --accent-red: #ef4444;
          --bg-primary: #0f172a;
          --bg-secondary: rgba(15, 23, 42, 0.8);
          --bg-tertiary: rgba(30, 41, 59, 0.6);
          --border-color: rgba(51, 65, 85, 0.8);
          --text-primary: #f1f5f9;
          --text-secondary: #cbd5e1;
        }

        .smart-home-content {
          padding: 0 !important;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%);
        }

        /* Header */
        .sh-header {
          text-align: center;
          margin-bottom: 30px;
          padding: 20px;
        }

        .sh-title {
          font-size: 2.5rem;
          font-weight: 700;
          background: linear-gradient(120deg, var(--primary-accent), #0ea5e9);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 10px;
          letter-spacing: -1px;
        }

        /* Status bar */
        .status-bar {
          display: flex;
          justify-content: center;
          gap: 30px;
          margin-top: 20px;
          flex-wrap: wrap;
          background: var(--bg-tertiary);
          padding: 15px 20px;
          border-radius: 12px;
          border: 2px solid var(--border-color);
          backdrop-filter: blur(10px);
        }

        .status-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .status-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }

        .status-dot.active {
          background-color: var(--accent-green);
          box-shadow: 0 0 10px var(--accent-green);
        }

        .timestamp {
          color: var(--primary-accent);
          font-family: "Courier New", monospace;
          font-weight: 600;
        }

        /* Grid de cômodos */
        .floorplan {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 20px;
          margin-bottom: 40px;
          padding: 30px;
        }

        /* Room */
        .room {
          background: var(--bg-tertiary);
          border: 2px solid var(--border-color);
          border-radius: 12px;
          padding: 25px;
          backdrop-filter: blur(10px);
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .room::before {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          width: 300px;
          height: 300px;
          background: radial-gradient(circle at top right, rgba(59, 130, 246, 0.15), transparent);
          pointer-events: none;
        }

        .room:hover {
          border-color: var(--primary-accent);
          box-shadow: 0 10px 30px rgba(59, 130, 246, 0.2);
          transform: translateY(-5px);
        }

        .room-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 1px solid var(--border-color);
          position: relative;
          z-index: 1;
        }

        .room-title {
          font-size: 1.6rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--text-primary);
        }

        .room-icon {
          font-size: 1.8rem;
        }

        .room-status {
          display: flex;
          gap: 6px;
          align-items: center;
        }

        .indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        .indicator.ok { background-color: var(--accent-green); }
        .indicator.warning { background-color: var(--accent-orange); }
        .indicator.critical { background-color: var(--accent-red); }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }

        /* Sensores */
        .sensors {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 12px;
          position: relative;
          z-index: 1;
        }

        .sensor-card {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 15px;
          text-align: center;
          transition: all 0.3s ease;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }

        .sensor-card::before {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          width: 100px;
          height: 100px;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.1), transparent);
          pointer-events: none;
        }

        .sensor-card:hover {
          border-color: var(--primary-accent);
          background: rgba(59, 130, 246, 0.08);
          transform: scale(1.05);
          box-shadow: 0 5px 20px rgba(59, 130, 246, 0.15);
        }

        .sensor-label {
          font-size: 0.75rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 8px;
          font-weight: 600;
          position: relative;
          z-index: 2;
        }

        .sensor-value {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--primary-accent);
          font-family: "Courier New", monospace;
          margin-bottom: 5px;
          position: relative;
          z-index: 2;
        }

        .sensor-value--ok {
          color: var(--accent-green);
        }

        .sensor-unit {
          font-size: 0.8rem;
          color: var(--text-secondary);
          position: relative;
          z-index: 2;
        }

        .sensor-bar {
          width: 100%;
          height: 4px;
          background: rgba(51, 65, 85, 0.5);
          border-radius: 2px;
          margin-top: 8px;
          overflow: hidden;
        }

        .sensor-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--accent-green), var(--primary-accent));
          border-radius: 2px;
          transition: width 0.6s ease;
        }

        /* Painéis */
        .control-panel {
          background: var(--bg-tertiary);
          border: 2px solid var(--border-color);
          border-radius: 12px;
          padding: 25px;
          backdrop-filter: blur(10px);
          margin: 0 30px 30px;
          position: relative;
          overflow: hidden;
        }

        .control-panel::before {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          width: 300px;
          height: 300px;
          background: radial-gradient(circle at top right, rgba(59, 130, 246, 0.15), transparent);
          pointer-events: none;
        }

        .control-panel--mt {
          margin-top: 20px;
        }

        .control-title {
          font-size: 1.4rem;
          font-weight: 700;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--text-primary);
          position: relative;
          z-index: 1;
        }

        .control-buttons {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 15px;
        }

        .btn-control {
          padding: 12px 24px;
          border: 2px solid var(--primary-accent);
          background: transparent;
          color: var(--primary-accent);
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.95rem;
          position: relative;
          overflow: hidden;
        }

        .btn-control:hover {
          background: var(--primary-accent);
          color: var(--bg-primary);
          transform: translateY(-2px);
        }

        .btn-control.active {
          background: var(--primary-accent);
          color: var(--bg-primary);
        }

        /* Grid do "Consumo Total" */
        .total-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          position: relative;
          z-index: 1;
        }

        /* Footer */
        .sh-footer {
          text-align: center;
          padding: 30px 20px 10px;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        /* Scrollbar customizada */
        ::-webkit-scrollbar {
          width: 10px;
          height: 10px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.6);
          border-radius: 10px;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, var(--primary-accent), var(--bg-primary));
          border-radius: 10px;
          border: 2px solid rgba(15, 23, 42, 0.6);
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, var(--bg-primary), var(--primary-accent));
        }

        * {
          scrollbar-width: thin;
          scrollbar-color: var(--primary-accent) rgba(15, 23, 42, 0.6);
        }

        /* Responsivo */
        @media (max-width: 768px) {
          .floorplan {
            grid-template-columns: 1fr !important;
            padding: 20px !important;
          }

          .sensors {
            grid-template-columns: repeat(2, 1fr) !important;
          }

          .control-panel {
            margin-left: 20px !important;
            margin-right: 20px !important;
          }

          .sh-title {
            font-size: 1.8rem;
          }
        }
      `;
      container.appendChild(style);

      rendered = true;
    }
  }

  function randomValue(min, max) {
    return Math.random() * (max - min) + min;
  }

  function setupSimulation() {
    // Simulação de dados em tempo real
    const sensorData = {
      sala: {
        temp: { min: 20, max: 24, unit: "°C" },
        humidity: { min: 40, max: 50, unit: "%" },
        light: { min: 150, max: 350, unit: "" },
        co2: { min: 550, max: 700, unit: "" },
      },
      cozinha: {
        gas: { min: 0.3, max: 1.2, unit: "" },
        smoke: { min: 8, max: 25, unit: "" },
        temp: { min: 22, max: 26, unit: "°C" },
        water: { min: 48, max: 56, unit: "°C" },
      },
      quarto: {
        temp: { min: 18, max: 22, unit: "°C" },
        humidity: { min: 42, max: 54, unit: "%" },
        motion: { values: ["SIM", "NÃO"] },
        light: { min: 0, max: 50, unit: "" },
      },
      banheiro: {
        water: { min: 60, max: 120, unit: "" },
        humidity: { min: 55, max: 70, unit: "%" },
        temp: { min: 21, max: 25, unit: "°C" },
        motion: { values: ["SIM", "NÃO"] },
      },
    };

    function setText(id, value) {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    }

    function updateTimestamp() {
      const now = new Date();
      const timeStr = now.toLocaleTimeString("pt-BR");
      setText("timestamp", timeStr);
    }

    function updateSensors() {
      // Sala
      setText(
        "temp-sala",
        Math.round(
          randomValue(sensorData.sala.temp.min, sensorData.sala.temp.max) * 10
        ) /
          10 +
          sensorData.sala.temp.unit
      );
      setText(
        "humid-sala",
        Math.round(
          randomValue(
            sensorData.sala.humidity.min,
            sensorData.sala.humidity.max
          )
        ) + sensorData.sala.humidity.unit
      );
      setText(
        "luz-sala",
        Math.round(
          randomValue(sensorData.sala.light.min, sensorData.sala.light.max)
        )
      );
      setText(
        "co2-sala",
        Math.round(
          randomValue(sensorData.sala.co2.min, sensorData.sala.co2.max)
        )
      );

      // Cozinha
      setText(
        "gas-cozinha",
        Math.round(
          randomValue(sensorData.cozinha.gas.min, sensorData.cozinha.gas.max) *
            10
        ) / 10
      );
      setText(
        "smoke-cozinha",
        Math.round(
          randomValue(
            sensorData.cozinha.smoke.min,
            sensorData.cozinha.smoke.max
          )
        )
      );
      setText(
        "temp-cozinha",
        Math.round(
          randomValue(
            sensorData.cozinha.temp.min,
            sensorData.cozinha.temp.max
          ) * 10
        ) /
          10 +
          sensorData.cozinha.temp.unit
      );
      setText(
        "agua-cozinha",
        Math.round(
          randomValue(
            sensorData.cozinha.water.min,
            sensorData.cozinha.water.max
          ) * 10
        ) /
          10 +
          sensorData.cozinha.water.unit
      );

      // Quarto
      setText(
        "temp-quarto",
        Math.round(
          randomValue(sensorData.quarto.temp.min, sensorData.quarto.temp.max) *
            10
        ) /
          10 +
          sensorData.quarto.temp.unit
      );
      setText(
        "humid-quarto",
        Math.round(
          randomValue(
            sensorData.quarto.humidity.min,
            sensorData.quarto.humidity.max
          )
        ) + sensorData.quarto.humidity.unit
      );
      setText("motion-quarto", Math.random() > 0.7 ? "SIM" : "NÃO");
      setText(
        "luz-quarto",
        Math.round(
          randomValue(sensorData.quarto.light.min, sensorData.quarto.light.max)
        )
      );

      // Banheiro
      setText(
        "agua-banheiro",
        Math.round(
          randomValue(
            sensorData.banheiro.water.min,
            sensorData.banheiro.water.max
          )
        )
      );
      setText(
        "humid-banheiro",
        Math.round(
          randomValue(
            sensorData.banheiro.humidity.min,
            sensorData.banheiro.humidity.max
          )
        ) + sensorData.banheiro.humidity.unit
      );
      setText(
        "temp-banheiro",
        Math.round(
          randomValue(
            sensorData.banheiro.temp.min,
            sensorData.banheiro.temp.max
          ) * 10
        ) /
          10 +
          sensorData.banheiro.temp.unit
      );
      setText("motion-banheiro", Math.random() > 0.85 ? "SIM" : "NÃO");

      // Totais
      setText("total-energia", Math.round(randomValue(10, 15) * 10) / 10);
      setText("total-agua", Math.round(randomValue(150, 220)));

      updateTimestamp();
    }

    function updateIndicators() {
      ["sala", "cozinha", "quarto", "banheiro"].forEach((room) => {
        const indicator = document.getElementById(`indicator-${room}`);
        if (!indicator) return;

        const rand = Math.random();
        indicator.className = "indicator";
        if (rand > 0.9) indicator.classList.add("critical");
        else if (rand > 0.7) indicator.classList.add("warning");
        else indicator.classList.add("ok");
      });
    }

    // Inicializar valores
    updateSensors();
    updateIndicators();

    // Limpar intervalos anteriores
    if (window.smartHomeInterval) clearInterval(window.smartHomeInterval);
    if (window.smartHomeIndicatorInterval)
      clearInterval(window.smartHomeIndicatorInterval);

    // Iniciar novos intervalos
    window.smartHomeInterval = setInterval(updateSensors, 3000);
    window.smartHomeIndicatorInterval = setInterval(updateIndicators, 5000);

    // Adicionar listeners aos botões de controle
    document.querySelectorAll(".btn-control").forEach((btn) => {
      btn.addEventListener("click", function () {
        document
          .querySelectorAll(".btn-control")
          .forEach((b) => b.classList.remove("active"));
        this.classList.add("active");
      });
    });
  }

  SmartHome.init = function () {
    ensureRendered();
    // Aguarda o HTML existir antes de iniciar a simulação
    window.__dashUtils
      .waitForEl("#smart-home-container .room")
      .then(setupSimulation)
      .catch(() => setupSimulation());
  };

  window.SmartHome = SmartHome;
})();