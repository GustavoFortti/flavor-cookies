# Guia Visual da Estrutura do Código

## 🎯 Visão Geral

O código foi dividido em **componentes modulares** para facilitar a leitura, manutenção e reutilização.

---

## 📊 Diagrama da Estrutura

```
┌─────────────────────────────────────┐
│         index.html                  │  ← Página principal
│  - Estrutura HTML básica            │
│  - Links para estilos e scripts     │
│  - Containers vazios para componentes│
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│       styles/global.css             │  ← Estilos globais
│  - Reset CSS                        │
│  - Configurações básicas            │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────────┐
│              js/components/                          │
│  ┌──────────────────────────────────────────────┐  │
│  │  header.js                                    │  │ ← Menu de navegação
│  │  - Web Component com Shadow DOM               │  │
│  │  - Navegação sticky                           │  │
│  │  - Função scrollToSection()                   │  │
│  └──────────────────────────────────────────────┘  │
│                                                      │
│  ┌──────────────────────────────────────────────┐  │
│  │  hero.js                                      │  │ ← Seção hero
│  │  - Web Component                              │  │
│  │  - Título principal + descrição               │  │
│  │  - Gradientes animados                        │  │
│  └──────────────────────────────────────────────┘  │
│                                                      │
│  ┌──────────────────────────────────────────────┐  │
│  │  secao-estrategica.js                        │  │ ← Quem somos
│  │  - IIFE com Shadow DOM                       │  │
│  │  - Cards de consultoria/parceiros            │  │
│  │  - Grid responsivo                           │  │
│  └──────────────────────────────────────────────┘  │
│                                                      │
│  ┌──────────────────────────────────────────────┐  │
│  │  dashboard.js (Parte 1)                      │  │ ← Dashboard: Estilos
│  │  - Estilos CSS completos                     │  │
│  │  - Layout da janela (window container)       │  │
│  │  - Estilos dos gráficos e métricas           │  │
│  └──────────────────────────────────────────────┘  │
│                      ↓                              │
│  ┌──────────────────────────────────────────────┐  │
│  │  dashboard-html.js (Parte 2)                 │  │ ← Dashboard: HTML
│  │  - Estrutura HTML do dashboard               │  │
│  │  - 5 abas (Financeiro, Ocupação, etc)        │  │
│  │  - Métricas e containers de gráficos         │  │
│  └──────────────────────────────────────────────┘  │
│                      ↓                              │
│  ┌──────────────────────────────────────────────┐  │
│  │  dashboard-charts.js (Parte 3)               │  │ ← Dashboard: Gráficos
│  │  - Lógica das abas                           │  │
│  │  - Configuração Chart.js                     │  │
│  │  - Criação de todos os gráficos              │  │
│  └──────────────────────────────────────────────┘  │
│                                                      │
│  ┌──────────────────────────────────────────────┐  │
│  │  cases.js                                     │  │ ← Serviços
│  │  - Web Component                              │  │
│  │  - Cards de serviços                          │  │
│  │  - Tags de tecnologias                        │  │
│  └──────────────────────────────────────────────┘  │
│                                                      │
│  ┌──────────────────────────────────────────────┐  │
│  │  clientes.js                                  │  │ ← Clientes
│  │  - IIFE com Shadow DOM                       │  │
│  │  - Grid de logos                              │  │
│  └──────────────────────────────────────────────┘  │
│                                                      │
│  ┌──────────────────────────────────────────────┐  │
│  │  contact.js                                   │  │ ← Contato
│  │  - Web Component                              │  │
│  │  - Formulário com validação                   │  │
│  │  - handleSubmit(), mostrarMensagem()          │  │
│  └──────────────────────────────────────────────┘  │
│                                                      │
│  ┌──────────────────────────────────────────────┐  │
│  │  footer.js                                    │  │ ← Rodapé
│  │  - Web Component                              │  │
│  │  - Links, redes sociais                       │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│        js/main.js                   │  ← Inicializador
│  - DOMContentLoaded listener       │
│  - Inicializa todos componentes    │
└─────────────────────────────────────┘
```

---

## 🔍 Detalhamento por Componente

### 1️⃣ **Header** (`header.js`)
```javascript
class HeaderSection extends HTMLElement {
    // Métodos principais:
    - constructor()        // Cria Shadow DOM
    - connectedCallback()  // Renderiza ao conectar
    - scrollToSection()    // Navegação suave
    - render()             // Template + estilos
}
```

### 2️⃣ **Hero** (`hero.js`)
```javascript
class HeroSection extends HTMLElement {
    // Estrutura simples:
    - constructor()
    - connectedCallback()
    - render()  // Título + descrição + gradientes
}
```

### 3️⃣ **Seção Estratégica** (`secao-estrategica.js`)
```javascript
(function() {
    // IIFE (executa imediatamente)
    - Pega container do DOM
    - Cria Shadow DOM
    - Adiciona HTML e estilos
})();
```

### 4️⃣ **Dashboard** (3 arquivos)

**Parte 1 - Estilos** (`dashboard.js`)
```javascript
(function() {
    // Apenas CSS
    - Cria elemento <style>
    - Define todas as classes CSS
    - Anexa ao container
})();
```

**Parte 2 - HTML** (`dashboard-html.js`)
```javascript
(function() {
    // Estrutura HTML
    - Cria divs e containers
    - 5 abas com métricas
    - Canvas para gráficos
})();
```

**Parte 3 - Gráficos** (`dashboard-charts.js`)
```javascript
setTimeout(() => {
    // Lógica e dados
    - Event listeners para abas
    - new Chart() para cada gráfico
    - Configuração Chart.js
}, 200);
```

### 5️⃣ **Cases** (`cases.js`)
```javascript
class CasesComponent extends HTMLElement {
    // Cards de serviços
    - render()  // 5 cards com ícones e tags
}
```

### 6️⃣ **Clientes** (`clientes.js`)
```javascript
(function() {
    // Grid de logos
    - Shadow DOM
    - 3 cards de clientes
})();
```

### 7️⃣ **Contact** (`contact.js`)
```javascript
class ContactComponent extends HTMLElement {
    // Métodos:
    - handleSubmit()      // Processa formulário
    - mostrarMensagem()   // Feedback visual
    - resetarFormulario() // Limpa campos
    - render()            // Formulário completo
}
```

### 8️⃣ **Footer** (`footer.js`)
```javascript
class FooterSection extends HTMLElement {
    // Footer completo
    - render()  // Rodapé com links e copyright
}
```

### 9️⃣ **Main** (`main.js`)
```javascript
document.addEventListener('DOMContentLoaded', () => {
    // Inicializa todos os componentes
    - new HeaderSection()
    - new HeroSection()
    - new CasesComponent()
    - new ContactComponent()
    - new FooterSection()
});
```

---

## 🎨 Padrões de Código Utilizados

### Web Components
```javascript
class MeuComponente extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }
    
    connectedCallback() {
        this.render();
    }
    
    render() {
        this.shadowRoot.innerHTML = `...`;
    }
}

customElements.define('meu-componente', MeuComponente);
```

### IIFE (Immediately Invoked Function Expression)
```javascript
(function() {
    // Código executado imediatamente
    // Não polui escopo global
})();
```

### Shadow DOM
- **Vantagem**: Estilos isolados, sem conflitos
- **Uso**: Cada componente tem seu próprio DOM

---

## 📝 Convenções de Nomenclatura

| Tipo | Padrão | Exemplo |
|------|--------|---------|
| Classes | PascalCase | `HeaderSection` |
| Arquivos | kebab-case | `header.js` |
| IDs | kebab-case | `header-section` |
| Classes CSS | kebab-case | `.nav-links` |
| Variáveis CSS | kebab-case | `--primary-gradient` |

---

## 🚀 Fluxo de Execução

1. **Navegador carrega** `index.html`
2. **CSS global** é aplicado
3. **Chart.js** é carregado via CDN
4. **Componentes** são registrados (classes/IIFEs executam)
5. **DOMContentLoaded** dispara
6. **main.js** inicializa componentes
7. **Dashboard** carrega com delay (aguarda Chart.js)
8. **Página** está pronta!

---

## 💡 Dicas de Navegação

- **Buscar por seção**: Use Ctrl+F com nome da seção
- **Ver estilos**: Abra arquivo `.js` do componente
- **Modificar dados**: Busque por `data:` nos arquivos
- **Alterar cores**: Procure por `--primary-gradient` ou códigos hex

---

## 🔗 Dependências Entre Arquivos

```
index.html
    ↓ carrega
styles/global.css
    ↓ carrega (em ordem)
js/components/* 
    ↓ aguarda
main.js (inicializa tudo)
```

**Importante**: A ordem dos scripts no `index.html` importa!
