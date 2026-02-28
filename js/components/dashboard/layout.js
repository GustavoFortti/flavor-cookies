  (function() {
    const container = window.dashboardContainer;
    if (!container) return;

    const root = document.createElement('div');
    root.id = 'hospital-dashboard-wrapper';

    root.innerHTML = `
      <div class="dashboard-header">
        <h1>Nossos Destaques</h1>
        <p>
          Os números da Martinelli Representações falam por si e demonstram nossa capacidade de gerar resultados expressivos para nossos parceiros
  comerciais. Nossa trajetória é marcada por conquistas que refletem comprometimento, profissionalismo e excelência operacional.
        </p>
      </div>

      <!-- HOSPITAL -->
      <div id="hospital-view" class="dashboard-view active">
        <div class="window-container">
          <div class="window-titlebar">
            <div class="window-title">Mapa de atuação</div>
          </div>
          <div class="window-content">
            <div class="case-card">
              <h3 class="case-title">
                <span class="badge">Território</span> Sudeste - nossa área de atuação
              </h3>

              <div class="case-grid">
                <div class="case-item">
                  <h1>100K+</h1>
                  <h4>Toneladas/Ano</h4>
                  <p>
                  Volume de farelo de soja comercializado anualmente.
                  </p>
                  </div>

                <div class="case-item">
                  <h1>R$180M</h1>
                  <h4>Faturamento Anual</h4>
                <p>
                  Média de receita consolidada por ano.

                  </p>
                </div>
                
                <div class="case-item">
                  <h1>R$3B+</h1>
                  <h4>Vendas Históricas</h4>
                  <p>
                    Volume total negociado ao longo dos anos.
                  </p>
                </div>
              </div>

              <div class="case-footnote">
                ℹ️ O mapa abaixo ilustra nossa área de cobertura.
              </div>
            </div>

            <div id="map" style="width:100%;height:600px;margin-top:20px;"></div>
          </div>
        </div>
      </div>
    `;

    container.appendChild(root);

    // Carregar Plotly e criar o mapa
    const script = document.createElement('script');
    script.src = 'https://cdn.plot.ly/plotly-latest.min.js';
    script.onload = function() {
      // Carregar o GeoJSON do Brasil completo (estados)
      fetch("https://raw.githubusercontent.com/codeforamerica/click_that_hood/master/public/data/brazil-states.geojson")
        .then(r => r.json())
        .then(geojson => {
          const ids = geojson.features.map(f => f.properties.sigla);
          
          // Atribuir valores: ES, SP, MG = 100, outros estados = 30
          const valores = ids.map(sigla => {
            if (sigla === 'ES' || sigla === 'SP' || sigla === 'MG') {
              return 100;
            }
            return 30;
          });

          const mapaBrasil = {
            type: "choroplethmapbox",
            geojson: geojson,
            locations: ids,
            z: valores,
            featureidkey: "properties.sigla",
            name: "Atuação Regional",
            showlegend: false,
            colorscale: [
              [0, "#9ed8a3"],      // Verde bem claro para outros estados
              [0.5, "#9ec9a0"],    // Verde claro
              [1, "#2e7d32"]       // Verde escuro para ES, SP, MG
            ],
            marker: {
              line: { color: "#ffffff", width: 1.5 }
            },
            showscale: false,
            hovertemplate: "<b>%{location}</b><br>" +
              "<extra></extra>"
          };

          const layout = {
            mapbox: {
              style: "carto-positron",
              center: { lat: -20, lon: -46 },
              zoom: 4,
            },
            margin: { t: 0, b: 0, l: 0, r: 0 },
            showlegend: false,
            dragmode: false  // Desabilita o arrasto
          };

          const config = {
            responsive: true,
            displayModeBar: false,  // Remove completamente a barra de ferramentas
            staticPlot: false,  // Mantém false para permitir hover
            scrollZoom: false,  // Desabilita zoom com scroll
            doubleClick: false  // Desabilita double click
          };

          // REMOVER ESTE BLOCO INTEIRO:
          Plotly.newPlot("map", [mapaBrasil], layout, config).then(() => {
            const mapElement = document.getElementById('map');
            mapElement.on('plotly_relayout', function(eventdata) {
              if (eventdata['mapbox.zoom'] !== undefined) {
                if (eventdata['mapbox.zoom'] < 3) {
                  Plotly.relayout('map', {'mapbox.zoom': 3});
                }
                if (eventdata['mapbox.zoom'] > 8) {
                  Plotly.relayout('map', {'mapbox.zoom': 8});
                }
              }
            });
          });
        })
        .catch(err => console.error("Erro ao carregar GeoJSON:", err));
    };
    document.head.appendChild(script);

    setTimeout(() => {
      document.querySelectorAll('.toggle-btn').forEach(btn => {
        btn.addEventListener('click', function() {
          const view = this.dataset.view;

          document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
          this.classList.add('active');

          document.querySelectorAll('.dashboard-view').forEach(v => v.classList.remove('active'));

          if (view === 'hospital') {
            document.getElementById('hospital-view').classList.add('active');
          }

          if (view === 'smart-home') {
            document.getElementById('smart-home-view').classList.add('active');
            window.SmartHome && window.SmartHome.init && window.SmartHome.init();
          }

          if (view === 'machinery') {
            document.getElementById('machinery-view').classList.add('active');
            window.MachineryMonitor && window.MachineryMonitor.init && window.MachineryMonitor.init();
          }
        });
      });
    }, 50);
  })();