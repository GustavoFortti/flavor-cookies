# Projeto Landing Page - Data Bridge Consulting

## 📁 Estrutura de Arquivos

```
projeto/
│
├── index.html                          # Arquivo HTML principal
│
├── styles/
│   └── global.css                      # Estilos globais
│
├── js/
│   ├── components/
│   │   ├── header.js                   # Componente do cabeçalho/menu
│   │   ├── hero.js                     # Seção hero (topo)
│   │   ├── secao-estrategica.js        # Seção "Quem somos"
│   │   ├── dashboard.js                # Dashboard - Parte 1 (estilos)
│   │   ├── dashboard-html.js           # Dashboard - Parte 2 (HTML)
│   │   ├── dashboard-charts.js         # Dashboard - Parte 3 (gráficos)
│   │   ├── cases.js                    # Seção de serviços
│   │   ├── clientes.js                 # Seção de clientes
│   │   ├── contact.js                  # Formulário de contato
│   │   └── footer.js                   # Rodapé
│   │
│   └── main.js                         # Arquivo principal de inicialização
│
└── assets/                             # Pasta de imagens (não incluída)
    ├── dashboard.png
    ├── power-bi.png
    ├── databricks.png
    ├── google.png
    ├── azure.png
    ├── aws.png
    ├── elastic.png
    ├── auda.png
    ├── medgrid.png
    └── one_grid.png
```

## 🚀 Como usar

1. **Abra o arquivo `index.html`** em um navegador moderno
2. Todos os componentes serão carregados automaticamente
3. A página é totalmente responsiva e funcional

## 📦 Componentes

### Header (`header.js`)
- Menu de navegação fixo no topo
- Links para todas as seções da página
- Scroll suave ao clicar nos links

### Hero (`hero.js`)
- Seção inicial com título principal
- Gradiente animado de fundo
- Call-to-action principal

### Seção Estratégica (`secao-estrategica.js`)
- Cards de consultoria e parceiros
- Logos de tecnologias parceiras
- Animações hover

### Dashboard (`dashboard.js`, `dashboard-html.js`, `dashboard-charts.js`)
- Dashboard interativo com múltiplas abas
- Gráficos com Chart.js
- Métricas e KPIs
- Filtros por ano e mês
- 5 categorias: Financeiro, Ocupação, Qualidade, RH, Acesso

### Cases (`cases.js`)
- Cards de serviços oferecidos
- Tags de tecnologias
- Animações hover

### Clientes (`clientes.js`)
- Grid de logos de clientes
- Cards com hover effect

### Contact (`contact.js`)
- Formulário de contato completo
- Validação de campos
- Mensagens de sucesso/erro

### Footer (`footer.js`)
- Informações da empresa
- Links para redes sociais
- Copyright

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilos modernos com gradientes e animações
- **JavaScript ES6+**: Web Components nativos
- **Chart.js**: Biblioteca para gráficos
- **Shadow DOM**: Encapsulamento de componentes
- **Custom Elements**: Componentes reutilizáveis

## 🎨 Características

- ✅ Design moderno e profissional
- ✅ Totalmente responsivo (mobile, tablet, desktop)
- ✅ Componentes modulares e reutilizáveis
- ✅ Animações suaves
- ✅ Performance otimizada
- ✅ Código limpo e organizado

## 📱 Responsividade

O site se adapta automaticamente a diferentes tamanhos de tela:
- **Desktop**: Layout completo com todas as funcionalidades
- **Tablet**: Layout adaptado com grid responsivo
- **Mobile**: Layout otimizado para telas pequenas

## 🔧 Personalização

Para personalizar o site:

1. **Cores**: Edite as variáveis CSS em cada componente
2. **Textos**: Modifique o conteúdo nos arquivos `.js`
3. **Imagens**: Substitua os arquivos na pasta `assets/`
4. **Gráficos**: Altere os dados em `dashboard-charts.js`

## 📝 Ordem de Carregamento

1. `index.html` carrega as dependências
2. Componentes são registrados como Custom Elements
3. `main.js` inicializa os componentes no DOM
4. Dashboard é carregado com delay para garantir Chart.js

## 💡 Dicas

- Use um servidor local para desenvolvimento (ex: Live Server no VS Code)
- Os componentes usam Shadow DOM para isolamento de estilos
- Certifique-se de que todas as imagens existem na pasta `assets/`
- O Chart.js é carregado via CDN no `index.html`

## 🐛 Solução de Problemas

**Gráficos não aparecem:**
- Verifique se o Chart.js foi carregado corretamente
- Confira o console do navegador por erros

**Imagens não aparecem:**
- Verifique se os caminhos das imagens estão corretos
- Certifique-se de que os arquivos existem na pasta `assets/`

**Componentes não carregam:**
- Verifique se todos os scripts estão sendo importados no `index.html`
- Confira a ordem de carregamento dos scripts

## 📄 Licença

Este projeto é de código aberto e pode ser usado livremente.
