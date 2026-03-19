import "./About.css"
import { motion } from "framer-motion"

import aboutImage from "../../assets/images/about/about-image.png";

function About () {

    const image = [
        {src: aboutImage, alt: "homem sentado, fundo cinza"}
    ]

    return (
        <section id="about" className="about">


            <div className="about-main">
                <motion.div
                    className="text-col"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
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
                        className="about-subtitle"
                        variants={blurFade}
                    >
                        SOBRE MIM
                    </motion.span>

                    <motion.h2 
                        className="about-title"
                        variants={blurFade}
                    >
                        Construindo soluções modernas e de impacto
                    </motion.h2>

                    <motion.p 
                        className="about-text"
                        variants={blurFade}
                    >
                        Desenvolvedor apaixonado por criar experiências web interativas, intuitivas e eficientes, transformando ideias em soluções práticas e impactantes. Tenho experiência em desenvolvimento web com ênfase em front-end e análise de dados.<br>
                        </br>

                        <br></br>Sou estudante de Ciência da Computação na UFFS e estou constantemente em busca de novas ferramentas e desafios que me permitam evoluir profissionalmente e entregar soluções que facilitem o dia a dia dos usuários.

                    </motion.p>

                </motion.div>

                <motion.div
                    className="about-image"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={imageReveal}
                >
                    <img src={image[0].src} alt={image[0].alt} />
                </motion.div>

            </div>
        </section>
    )
}

export default About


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
            duration: 1,
            ease: [0.25, 0.1, 0.25, 1]
        }
    }
}


const imageReveal = {
    hidden: {
        opacity: 0,
        scale: 0.9,
        filter: "blur(8px)"
    },
    visible: {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        transition: {
            duration: 1.2,
            ease: [0.25, 0.1, 0.25, 1]
        }
    }
}