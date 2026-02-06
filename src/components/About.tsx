
import { motion } from 'framer-motion';
import { Code, Server, Database } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4"><span className="border-b-4 border-primary pb-2">About Me</span></h2>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="col-span-2 glass-card p-8 md:p-12"
                    >
                        <div className="space-y-6 text-slate-300 leading-relaxed text-lg text-justify">
                            <p>
                                I am a motivated <span className="text-white font-semibold">Computer Science and Engineering undergraduate</span> developed a strong foundation in full-stack web development and programming fundamentals. My journey involves hands-on experience in building scalable applications and solving complex problems.
                            </p>
                            <p>
                                I successfully developed a full-stack <span className="text-primary">E-commerce website</span> using Python, MySQL, HTML, CSS, and JavaScript, where I managed both the backend logic and frontend experience. Additionally, I created a 2D game that honed my logical thinking and problem-solving skills.
                            </p>
                            <p>
                                Proficient in <span className="text-accent">Python, JavaScript, React, and Node.js</span>, I also have a solid grasp of core CS concepts like OOP, DBMS, and Computer Networks. With practical experience from my internship at <span className="text-white font-semibold">Tap Academy</span> and a consistent academic record (CGPA 7.9), I am eager to launch my career in software development.
                            </p>
                        </div>
                    </motion.div>

                    <div className="space-y-6">
                        {[
                            { icon: <Code size={32} />, title: "Frontend", desc: "React, Tailwind, HTML/CSS" },
                            { icon: <Server size={32} />, title: "Backend", desc: "Node.js, Python" },
                            { icon: <Database size={32} />, title: "Database", desc: "MySQL" }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 + (idx * 0.1) }}
                                viewport={{ once: true }}
                                className="glass-card p-6 flex items-center gap-4 hover:bg-slate-800/50"
                            >
                                <div className="p-3 bg-primary/20 rounded-lg text-primary">
                                    {item.icon}
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">{item.title}</h3>
                                    <p className="text-slate-400 text-sm">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
