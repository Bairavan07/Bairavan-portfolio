
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const Education = () => {
    const education = [
        {
            id: 1,
            degree: "B.E Computer Science and Engineering",
            institute: "Anna University",
            location: "Coimbatore, India",
            year: "Expected 2026",
            gpa: "CGPA: 7.9",
        }
    ];

    return (
        <section id="education" className="py-20 relative bg-slate-900/30">
            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4"><span className="border-b-4 border-primary pb-2">Education</span></h2>
                </motion.div>

                <div className="space-y-8">
                    {education.map((edu, idx) => (
                        <motion.div
                            key={edu.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="glass-card p-8 flex flex-col md:flex-row gap-6 md:items-center border-l-4 border-l-primary"
                        >
                            <div className="p-4 bg-primary/20 rounded-full text-primary w-fit">
                                <GraduationCap size={40} />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                                <p className="text-xl text-primary font-medium mb-3">{edu.institute}</p>
                                <div className="flex flex-wrap gap-4 text-slate-400 text-sm">
                                    <div className="flex items-center gap-1">
                                        <Calendar size={16} />
                                        <span>{edu.year}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <MapPin size={16} />
                                        <span>{edu.location}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-slate-800 px-6 py-3 rounded-xl border border-slate-700">
                                <span className="text-2xl font-bold text-white">{edu.gpa.split(' ')[1]}</span>
                                <span className="text-slate-500 text-xs block uppercase tracking-wide">CGPA</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
