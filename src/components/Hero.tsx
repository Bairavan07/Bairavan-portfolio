
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin } from 'lucide-react';

const roles = ["Developer", "Designer", "Creator"];

const Hero = () => {
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const handleTyping = () => {
            const currentRole = roles[currentRoleIndex];

            if (isDeleting) {
                setDisplayText(prev => prev.substring(0, prev.length - 1));
            } else {
                setDisplayText(prev => currentRole.substring(0, prev.length + 1));
            }

            if (!isDeleting && displayText === currentRole) {
                setTimeout(() => setIsDeleting(true), 1500);
            } else if (isDeleting && displayText === "") {
                setIsDeleting(false);
                setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
            }
        };

        const timer = setTimeout(handleTyping, isDeleting ? 50 : 150);
        return () => clearTimeout(timer);
    }, [displayText, isDeleting, currentRoleIndex, roles]);

    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
            {/* Animated Background Blobs */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/30 rounded-full blur-[100px] mix-blend-multiply opacity-50 animate-blob shadow-[0_0_100px_rgba(59,130,246,0.3)]"></div>
            <div className="absolute top-0 -right-4 w-72 h-72 bg-accent/30 rounded-full blur-[100px] mix-blend-multiply opacity-50 animate-blob animation-delay-2000 shadow-[0_0_100px_rgba(139,92,246,0.3)]"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-500/30 rounded-full blur-[100px] mix-blend-multiply opacity-50 animate-blob animation-delay-4000 shadow-[0_0_100px_rgba(59,130,246,0.2)]"></div>

            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/40 backdrop-blur-md rounded-full border border-slate-700/50 shadow-xl">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                        </span>
                        <span className="text-emerald-400 font-medium tracking-wider text-xs uppercase">Available for Hire</span>
                    </div>

                    <div className="space-y-4">
                        <h1 className="text-6xl md:text-8xl font-black font-sans leading-tight tracking-tighter">
                            Design.<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-indigo-400 to-accent">Build.</span><br />
                            Scale.
                        </h1>
                        <p className="text-3xl md:text-5xl text-slate-400 font-light leading-tight">
                            I'm <span className="text-white font-bold">Bairavan</span>, <br />
                            a <span className="text-primary font-bold border-r-4 border-primary px-1">{displayText}</span>
                        </p>
                    </div>

                    <p className="text-slate-400 text-lg max-w-lg leading-relaxed border-l-2 border-slate-800 pl-6">
                        Crafting high-performance, visually stunning full-stack applications with modern technologies. Passionate about turning complex ideas into elegant digital solutions.
                    </p>

                    <div className="flex flex-wrap items-center gap-6 pt-4">
                        <a href="#projects" className="px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-blue-600 transition-all transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/40">
                            View Work
                        </a>
                        <div className="flex items-center gap-4">
                            <a href="https://github.com/Bairavan07" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-700 hover:border-primary hover:text-primary transition-all duration-300 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                                <Github size={24} />
                            </a>
                            <a href="https://www.linkedin.com/in/bairavan/" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-700 hover:border-primary hover:text-primary transition-all duration-300 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                                <Linkedin size={24} />
                            </a>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative flex justify-center items-center"
                >
                    <div className="relative w-80 h-80 md:w-[450px] md:h-[450px]">
                        {/* Pulsing Background Glow */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-full blur-3xl opacity-40 animate-pulse"></div>

                        {/* Outer Ring */}
                        <div className="absolute inset-[-15px] border border-slate-800/50 rounded-full"></div>

                        {/* Content Container */}
                        <div className="absolute inset-2 bg-slate-900 rounded-full z-10 border border-slate-800 shadow-2xl overflow-hidden p-3">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent z-10 pointer-events-none"></div>
                            <img
                                src="https://i.imgur.com/dytm01c.jpeg"
                                alt="Bairavan"
                                className="w-full h-full object-cover rounded-full z-20 grayscale hover:grayscale-0 transition-all duration-700"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Bairavan&background=3b82f6&color=fff&size=512';
                                }}
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
