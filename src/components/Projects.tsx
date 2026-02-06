import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
    const [filter, setFilter] = useState("All");

    const projects = [
        {
            id: 1,
            title: "Vader E-commerce",
            category: "Full Stack",
            description: "A secure, high-performance e-commerce engine. Engineered with Python/MySQL backend and a conversion-focused React frontend. Features real-time state management and fluid UI transitions.",
            stack: ["Python", "MySQL", "React", "Node.js", "Tailwind"],
            image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1332&auto=format&fit=crop",
            github: "#",
            demo: "#"
        },
        {
            id: 2,
            title: "Ghost Jumper",
            category: "Game Dev",
            description: "A custom 2D game engine optimized for performance. Implements advanced collision detection, sprite animation systems, and procedural world generation.",
            stack: ["Python", "OOP", "Pygame"],
            image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1170&auto=format&fit=crop",
            github: "#",
            demo: "#"
        }
    ];

    const filters = ["All", "Full Stack", "Game Dev"];

    const filteredProjects = filter === "All"
        ? projects
        : projects.filter(p => p.category === filter);

    return (
        <section id="projects" className="py-24 relative bg-slate-900/20">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8"
                >
                    <div className="text-center md:text-left">
                        <h2 className="text-4xl md:text-5xl font-black mb-4 underline decoration-primary/30 underline-offset-8 text-white tracking-tight">Selected Works</h2>
                        <p className="text-slate-400 text-lg max-w-xl">A collection of projects showcasing my technical depth and problem-solving approach.</p>
                    </div>

                    <div className="flex bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800 shadow-inner backdrop-blur-sm">
                        {filters.map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-8 py-3 rounded-xl font-bold transition-all duration-300 text-sm ${filter === f ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'text-slate-500 hover:text-white'}`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </motion.div>

                <motion.div layout className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                                key={project.id}
                                className="glass-card group flex flex-col h-full border-slate-800/50 hover:border-primary/40"
                            >
                                <div className="relative h-72 overflow-hidden m-4 rounded-2xl">
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10 opacity-60"></div>
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 left-4 z-20">
                                        <span className="px-3 py-1.5 bg-primary/20 backdrop-blur-md rounded-lg text-primary text-[10px] font-black uppercase tracking-widest border border-primary/30">
                                            {project.category}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-8 pt-4 flex flex-col flex-1">
                                    <h3 className="text-2xl font-black text-white mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                                    <p className="text-slate-400 mb-8 leading-relaxed font-medium line-clamp-3">{project.description}</p>

                                    <div className="mt-auto">
                                        <div className="flex flex-wrap gap-2 mb-8">
                                            {project.stack.map(tech => (
                                                <span key={tech} className="text-[10px] font-black px-3 py-1.5 bg-slate-950/50 rounded-lg text-slate-500 border border-slate-800 flex items-center gap-1.5">
                                                    <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex gap-4">
                                            <a href={project.github} className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 font-bold hover:border-slate-600 hover:text-white transition-all pointer-events-none opacity-40">
                                                <Github size={18} />
                                                <span>Source Code</span>
                                            </a>
                                            <a href={project.demo} className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl bg-primary text-white font-bold hover:bg-blue-600 transition-all pointer-events-none opacity-40 shadow-lg shadow-primary/20">
                                                <ExternalLink size={18} />
                                                <span>Live Demo</span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
