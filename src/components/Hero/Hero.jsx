import "./Hero.css";
import { motion } from "framer-motion";
import Aurora from "./Hero_effects/Aurora.jsx";
import LogoLoop from "./Hero_effects/LogoLoop.jsx";

import bibliotecaLogo from "../../assets/images/logo/biblioteca.png";
import bootstrapLogo from "../../assets/images/logo/bootstrap.png";
import githubLogo from "../../assets/images/logo/github.png";
import html5Logo from "../../assets/images/logo/html-5.png";
import jsLogo from "../../assets/images/logo/js.png";
import nodejsLogo from "../../assets/images/logo/node-js.png";
import linuxLogo from "../../assets/images/logo/plataforma-linux.png";
import postgreLogo from "../../assets/images/logo/postgre.png";
import windowsLogo from "../../assets/images/logo/windows.png";

function Hero() {
    const techLogos = [
        { src: bibliotecaLogo, alt: "Biblioteca" },
        { src: bootstrapLogo, alt: "Bootstrap" },
        { src: githubLogo, alt: "GitHub" },
        { src: html5Logo, alt: "HTML5" },
        { src: jsLogo, alt: "JavaScript" },
        { src: nodejsLogo, alt: "Node.js" },
        { src: linuxLogo, alt: "Linux" },
        { src: postgreLogo, alt: "PostgreSQL" },
        { src: windowsLogo, alt: "Windows" },
    ];

    const handleScroll = (id) => {
        const element = document.getElementById(id);
        if (element && window.lenis) {
            window.lenis.scrollTo(element, {
                offset: -100, 
                duration: 1.2
            });
        }
    };

    return (
        <section id="hero" className="hero">
            <div className="hero-bg">
                <Aurora 
                    colorStops={["#7cff67", "#B19EEF", "#5227FF"]} 
                    blend={0.43} 
                    amplitude={0.5} 
                    speed={0.6} 
                />
            </div>

            <div className="hero-container">
                <motion.div
                    className="hero-content"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.4 
                            }
                        }
                    }}
                >
                    <motion.span className="hero-tag" variants={blurFade}>
                        Transformando ideias em soluções
                    </motion.span>

                    <motion.h1 className="hero-title" variants={blurFade}>
                        Oi, me chamo <br /> Fernando
                    </motion.h1>

                    <motion.p className="hero-description" variants={blurFade}>
                        Crio soluções digitais modernas que unem design, performance e escalabilidade...
                    </motion.p>

                    <motion.div className="hero-buttons-container" variants={blurFade}>
                        <motion.button
                            className="hero-btn"
                            onClick={() => handleScroll("contact")}
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ type: "spring", stiffness: 200 }}
                        >
                            Vamos conversar
                        </motion.button>

                        <motion.button
                            className="hero-btn"
                            onClick={() => handleScroll("project")}
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ type: "spring", stiffness: 200 }}
                        >
                            Ver projetos
                        </motion.button>
                    </motion.div>

                    <motion.p className="hero-description-1" variants={blurFade}>
                        • Performance • Escalabilidade • Qualidade • Clareza • Inovação
                    </motion.p>
                </motion.div>

                <motion.div
                    className="hero-logos"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{
                        delay: 0.3,
                        duration: 1,
                        ease: [0.25, 0.1, 0.25, 1]
                    }}
                >
                    <LogoLoop
                        logos={techLogos}
                        speed={60}
                        gap={60}
                        direction="left"
                        scaleOnHover={true}
                        logoHeight={40}
                    />
                </motion.div>
            </div>
        </section>
    );
}

const blurFade = {
    hidden: {
        opacity: 0,
        filter: "blur(12px)",
        scale: 0.96
    },
    visible: {
        opacity: 1,
        filter: "blur(0px)",
        scale: 1,
        transition: {
            duration: 1.1,
            ease: [0.25, 0.1, 0.25, 1]
        }
    }
};

export default Hero;