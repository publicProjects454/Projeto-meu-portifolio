import "./Projects.css"
import { useRef, useState } from "react"
import { motion } from "framer-motion"
import TextType from "./Projects_effects/TextType.jsx" 

import a from "../../assets/images/projects/vermelho.png"
import d from "../../assets/images/projects/dashverde.png"
import e from "../../assets/images/projects/imobiliaria.png"
import f from "../../assets/images/projects/psi.png"

function Projects() {
    const trackRef = useRef(null)
    const [startTyping, setStartTyping] = useState(false)

    const scrollLeft = () => {
        trackRef.current.scrollBy({
            left: -400,
            behavior: "smooth"
        })
    }

    const scrollRight = () => {
        trackRef.current.scrollBy({
            left: 400,
            behavior: "smooth"
        })
    }

    return (
        <section id="project" className="projects">
            <div className="projects-container">
                <motion.div
                    className="project-header"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    onViewportEnter={() => {
                        setTimeout(() => setStartTyping(true), 300)
                    }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.3
                            }
                        }
                    }}
                >
                    <motion.span 
                        className="project-subtitle"
                        variants={blurFade}
                    >
                        Cases
                    </motion.span>

                    <motion.h2 
                        className="project-title"
                        variants={blurFade}
                    >
                        Inovação que se vê em cada {" "}
                        {startTyping && (
                            <TextType
                                text={["detalhe"]}
                                typingSpeed={75}
                                pauseDuration={5000000}
                                showCursor
                                cursorCharacter="|"
                                deletingSpeed={50}
                                variableSpeedEnabled={false}
                                cursorBlinkDuration={0.5}
                            />
                        )}
                    </motion.h2>

                    <motion.p 
                        className="project-text"
                        variants={blurFade}
                    >
                        Conecto ideias e estratégias para gerar impacto real, combinando inovação, tecnologia e design de excelência.
                    </motion.p>
                </motion.div>

                <motion.div
                    className="project-slider"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={sliderReveal}
                >
                    <div className="project-track" ref={trackRef}>
                        
                        <motion.div className="project-card">
                            <div className="card-content">
                                <span>Psicóloga</span>
                                <h3>Site institucional para psicologa</h3>
                            </div>
                            <img src={f} alt="Projeto Ideal" />
                            <a href="https://github.com/publicProjects454" target="_blank" rel="noopener noreferrer" className="card-link">
                                Saiba mais ↗
                            </a>
                        </motion.div>

                        <motion.div className="project-card">
                            <div className="card-content">
                                <span>Minha Casa Imóveis</span>
                                <h3>Gerenciamento de Imóveis</h3>
                            </div>
                            <img src={e} alt="Projeto 3Hub" />
                            <a href="https://github.com/publicProjects454" target="_blank" rel="noopener noreferrer" className="card-link">
                                Saiba mais ↗
                            </a>
                        </motion.div>

                        <motion.div className="project-card">
                            <div className="card-content">
                                <span>Data</span>
                                <h3>Dashboard interativo para análise de métricas e resultados</h3>
                            </div>
                            <img src={d} alt="Projeto WB2" />
                            <a href="https://github.com/publicProjects454" target="_blank" rel="noopener noreferrer" className="card-link">
                                Saiba mais ↗
                            </a>
                        </motion.div>

                        <motion.div className="project-card">
                            <div className="card-content">
                                <span>Gesso SC</span>
                                <h3>Landing Page que reproduz sua essência</h3>
                            </div>
                            <img src={a} alt="Projeto Inovai" />
                            <a href="https://github.com/publicProjects454" target="_blank" rel="noopener noreferrer" className="card-link">
                                Saiba mais ↗
                            </a>
                        </motion.div>
                   

                    </div>

                    <div className="arrow-container">
                        <button className="arrow" onClick={scrollLeft}>
                            ←
                        </button>
                        <button className="arrow" onClick={scrollRight}>
                            →
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Projects

const blurFade = {
    hidden: { opacity: 0, filter: "blur(12px)", scale: 0.96 },
    visible: {
        opacity: 1, filter: "blur(0px)", scale: 1,
        transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] }
    }
}

const sliderReveal = {
    hidden: { opacity: 0, y: 60, filter: "blur(8px)" },
    visible: {
        opacity: 1, y: 0, filter: "blur(0px)",
        transition: { duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }
    }
}