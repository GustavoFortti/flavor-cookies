// ==================== INICIALIZAR COMPONENTES ====================
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar Header
    const headerContainer = document.getElementById('header-section');
    headerContainer.appendChild(new HeaderSection());

    // Inicializar Hero
    const heroContainer = document.getElementById('hero-section');
    heroContainer.appendChild(new HeroSection());

    // Inicializar Cases
    const casesContainer = document.getElementById('cases-container');
    casesContainer.appendChild(new CasesComponent());

    // Inicializar sales
    const salesCtaComponent = document.getElementById('sales-cta-component');
    salesCtaComponent.appendChild(new SalesCTAComponent());

    
    // // Inicializar contacts
    // const contactContainer = document.getElementById('contact-container');
    // contactContainer.appendChild(new ContactComponent());

    // Inicializar Footer
    const footerContainer = document.getElementById('footer-section');
    footerContainer.appendChild(new FooterSection());
});
