import "./Skills.css"
import { motion } from "framer-motion"

function Skills() {
    return (
        <section id="skills" className="skills">
            <div className="skills-container">

    
                <motion.div
                    className="skills-header"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.25
                            }
                        }
                    }}
                >

                    <motion.span 
                        className="skills-subtitle"
                        variants={blurFade}
                    >
                        SKILLS
                    </motion.span>

                    <motion.h2 
                        className="skills-title"
                        variants={blurFade}
                    >
                        Tecnologias que utilizo
                    </motion.h2>

                    <motion.p 
                        className="skills-text"
                        variants={blurFade}
                    >
                        Experiência no desenvolvimento de aplicações modernas,
                        automações e análise de dados utilizando ferramentas
                        amplamente utilizadas no mercado.
                    </motion.p>

                </motion.div>

 
                <motion.div
                    className="skills-cards"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.15 
                            }
                        }
                    }}
                >

                    {skillsData.map((skill, index) => (
                        <motion.div
                            key={index}
                            className="skill-card"
                            variants={cardVariant}
                            whileHover={cardHover}
                        >
                            <h3>{skill.title}</h3>
                            <p>{skill.description}</p>
                            <span className="skill-tag">{skill.tag}</span>
                        </motion.div>
                    ))}

                </motion.div>

            </div>
        </section>
    )
}

export default Skills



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



const cardVariant = {
    hidden: {
        opacity: 0,
        y: 40,
        filter: "blur(8px)"
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.8,
            ease: [0.25, 0.1, 0.25, 1]
        }
    }
}


const cardHover = {
    y: -8,
    scale: 1.03,
    transition: {
        type: "spring",
        stiffness: 200,
        damping: 15
    }
}


const skillsData = [
    {
        title: "JavaScript",
        description: "Desenvolvimento de aplicações web modernas, interativas e performáticas, integrando front-end e APIs.",
        tag: "React • JS • Next.js"
    },
    {
        title: "Python",
        description: "Automação de processos, análise de dados e criação de dashboards interativos e relatórios.",
        tag: "Pandas • Dash • Plotly"
    },
    {
        title: "React & Front-End",
        description: "Construção de interfaces modernas com componentes reutilizáveis, SPA e animações interativas.",
        tag: "Hooks • SPA • UI • Framer Motion"
    },
    {
        title: "Node.js & Back-End",
        description: "Desenvolvimento de APIs RESTful e integração com bancos de dados, garantindo aplicações escaláveis.",
        tag: "REST • Express • APIs"
    },
    {
        title: "Banco de Dados",
        description: "Modelagem, manipulação e análise de dados para aplicações web e dashboards interativos.",
        tag: "SQL • PostgreSQL"
    },
    {
        title: "Ferramentas & Estudos",
        description: "Versionamento de código, colaboração em equipe e estudo de novas tecnologias modernas.",
        tag: "Git • GitHub • TypeScript • Tailwind CSS"
    }
]