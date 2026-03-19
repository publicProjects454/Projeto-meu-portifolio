import "./Cool.css"
import { motion } from "framer-motion"
import MetaBalls from "./Cool_effects/MetaBalls"

function Cool () {
    return (
        <section className="aboutw">

            <div className="text-colw">

                <motion.span
                    className="about-mew"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={blurLeft}
                >
                    PROCESSO
                </motion.span>

                <motion.h2
                    className="about-titlew"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={blurRight}
                >
                    Como eu desenvolvo projetos que buscam solucionar problemas
                </motion.h2>

                <div className="about-mainw">
                    <motion.div
                        className="about-textw"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={blurUp}
                    >
                        <p>
                            Busco desenvolver aplicações que combinam performance, boa arquitetura e experiência do usuário. 
                            Meu foco é construir interfaces modernas, código organizado e soluções escaláveis que resolvam problemas reais.
                        </p>
                    </motion.div>
                </div>

            </div>


            <motion.div
                className="about-imageww"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={metaReveal}
            >
                <MetaBalls
                    color="#ffffff"
                    cursorBallColor="#ffffff"
                    cursorBallSize={5}
                    ballCount={18}
                    animationSize={43}
                    enableMouseInteraction={true}
                    enableTransparency={true}
                    hoverSmoothness={0.020}
                    clumpFactor={1.1}
                    speed={0.5}
                />
            </motion.div>

        </section>
    )
}

export default Cool



const blurLeft = {
    hidden: {
        opacity: 0,
        x: -60,
        filter: "blur(10px)"
    },
    visible: {
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
        transition: {
            duration: 1,
            ease: [0.25, 0.1, 0.25, 1]
        }
    }
}


const blurRight = {
    hidden: {
        opacity: 0,
        x: 60,
        filter: "blur(10px)"
    },
    visible: {
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
        transition: {
            duration: 1.1,
            ease: [0.25, 0.1, 0.25, 1]
        }
    }
}

const blurUp = {
    hidden: {
        opacity: 0,
        y: 40,
        filter: "blur(10px)"
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 1,
            delay: 0.2,
            ease: [0.25, 0.1, 0.25, 1]
        }
    }
}


const metaReveal = {
    hidden: {
        opacity: 0,
        scale: 0.9,
        filter: "blur(12px)"
    },
    visible: {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        transition: {
            duration: 1.3,
            delay: 0.3,
            ease: [0.25, 0.1, 0.25, 1]
        }
    }
}