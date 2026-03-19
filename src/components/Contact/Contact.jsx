import "./Contact.css"
import { motion } from "framer-motion"

function Contact() {
    return (
        <section id="contact" className="contact">

   
            <motion.div
                className="contact-glow"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                    duration: 1.5,
                    ease: [0.25, 0.1, 0.25, 1]
                }}
            />

            <motion.div
                className="contact-container"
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
                    className="contact-tag"
                    variants={blurFade}
                >
                    CONTATO
                </motion.span>

                <motion.h2 
                    className="contact-title"
                    variants={blurFade}
                >
                    Vamos construir algo juntos
                </motion.h2>

                <motion.p 
                    className="contact-text"
                    variants={blurFade}
                >
                    Estou disponível para novos projetos e oportunidades.
                    Se você tem uma ideia ou precisa de um desenvolvedor
                </motion.p>

                <motion.div 
                    className="contact-actions"
                    variants={blurFade}
                >
                    <motion.a
                        href="https://wa.me/5549999406961" target="_blank" rel="noopener noreferrer"
                        className="contact-btn primary"
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 200 }}
                    >
                        Vamos conversar
                    </motion.a>

                    <div className="contact-secondary">


                        <motion.a 
                            href="https://github.com/fernando454" target="_blank" rel="noopener noreferrer"
                            whileHover={{ y: -3 }}

                        >
                            GitHub
                        </motion.a>

                        <motion.a 
                            href="https://wa.me/5549999406961" target="_blank" rel="noopener noreferrer"
                            whileHover={{ y: -3 }}
                        >
                            WhatsApp
                        </motion.a>

                        <motion.a 
                            href="/Curriculum/fernando_vidmar.pdf"  
                            target="_blank" 
                            rel="noopener noreferrer"
                            whileHover={{ y: -3 }}
                        >
                            Curriculum
                        </motion.a>
                    </div>
                </motion.div>

            </motion.div>
        </section>
    )
}

export default Contact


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