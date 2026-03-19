import "./Footbar.css"

function Footbar(){

    const handleScroll = (e, id) => {
        e.preventDefault();

        const element = document.getElementById(id);

        if (element && window.lenis) {
            window.lenis.scrollTo(element, {
                offset: -100,
                duration: 1.2
            });
        }
    };

    return(
        <div className="footer-wrapper">
            <footer className="footbar">
                <div className="footer-glow"></div>

                <div className="footer-bg-text">
                    fernando
                </div>

                <div className="footbar-container">

                    <div className="footer-col">
                        <h3>Navegação</h3>
                        <ul>
                            <li>
                                <a href="#" onClick={(e) => handleScroll(e, "hero")}>
                                    Início
                                </a>
                            </li>
                            <li>
                                <a href="#" onClick={(e) => handleScroll(e, "about")}>
                                    Sobre
                                </a>
                            </li>
                            <li>
                                <a href="#" onClick={(e) => handleScroll(e, "skills")}>
                                    Habilidades
                                </a>
                            </li>
                            <li>
                                <a href="#" onClick={(e) => handleScroll(e, "project")}>
                                    Projetos
                                </a>
                            </li>
                            <li>
                                <a href="#" onClick={(e) => handleScroll(e, "contact")}>
                                    Contato
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h3>Contato</h3>
                        <ul>
                            <li>
                                <a href="mailto:fernandovidmar6@gmail.com">
                                    fernandovidmar6@gmail.com
                                </a>
                            </li>
                            <li>
                                <a href="https://wa.me/5549999406961" target="_blank" rel="noopener noreferrer">
                                    (49) 99940-6961
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h3>Redes Sociais</h3>
                        <ul>
                            <li>
                                <a href="https://instagram.com/fernando_vidmar" target="_blank" rel="noopener noreferrer">
                                    Instagram
                                </a>
                            </li>
                            <li>
                                <a href="https://wa.me/5549999406961" target="_blank" rel="noopener noreferrer">
                                    WhatsApp
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h3>Localização</h3>
                        <ul>
                            <li>B. Belvedere</li>
                            <li>Chapecó - SC</li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h3>Legal</h3>
                        <ul>
                            <li>
                                <a href="#">Privacidade</a>
                            </li>
                            <li>
                                <a href="#">Termos de uso</a>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="rights">
                    <p>© 2026 — Desenvolvido por Fernando Vidmar</p>
                </div>
            </footer>
        </div>
    )
}

export default Footbar