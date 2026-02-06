import { motion } from 'framer-motion';
import { Layout, Server, Database, Box, Terminal, Cpu } from 'lucide-react';

const Skills = () => {
    const skillsConfig = [
        {
            category: "Frontend",
            icon: <Layout className="text-blue-400" />,
            items: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS", "TypeScript"]
        },
        {
            category: "Backend",
            icon: <Server className="text-emerald-400" />,
            items: ["Node.js", "Python", "REST APIs", "Express"]
        },
        {
            category: "Database",
            icon: <Database className="text-purple-400" />,
            items: ["MySQL", "PostgreSQL", "Database Design"]
        },
        {
            category: "Tools & Extras",
            icon: <Box className="text-orange-400" />,
            items: ["Git", "Vite", "VS Code", "Postman", "ChatGPT"]
        },
    ];

    return (
        <section id="skills" className="py-24 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -z-10"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px] -z-10"></div>

            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
                >
                    <div className="max-w-2xl text-center md:text-left">
                        <h2 className="text-4xl md:text-5xl font-black mb-6">
                            Expertise <span className="text-primary">&</span> Stack
                        </h2>
                        <p className="text-slate-400 text-lg">
                            Continuously learning and mastering modern web technologies to build efficient, scalable, and user-centric applications.
                        </p>
                    </div>
                    <div className="hidden md:flex items-center gap-2 px-6 py-3 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl">
                        <Terminal size={20} className="text-primary" />
                        <span className="text-sm font-mono text-slate-300">stack.config.json</span>
                    </div>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-center md:text-left">
                    {skillsConfig.map((skillSet, idx) => (
                        <motion.div
                            key={skillSet.category}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="glass-card p-8 group border-slate-800/50 hover:border-primary/50 transition-all duration-500 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Cpu size={80} />
                            </div>

                            <div className="p-4 bg-slate-800/50 rounded-2xl w-fit mb-6 group-hover:bg-primary/10 transition-colors mx-auto md:mx-0">
                                {skillSet.icon}
                            </div>

                            <h3 className="text-xl font-bold mb-6 text-white group-hover:text-primary transition-colors">{skillSet.category}</h3>
                            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                                {skillSet.items.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1.5 text-xs font-bold bg-slate-950/50 text-slate-400 rounded-lg border border-slate-800 group-hover:border-slate-700 transition-colors"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
