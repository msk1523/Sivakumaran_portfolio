
import { motion } from 'framer-motion';

const Section = ({ title, description, details, color, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-screen flex flex-col justify-center items-start p-20 w-full pointer-events-none"
        >
            <div className="pointer-events-auto bg-black/40 backdrop-blur-lg border border-white/10 p-8 rounded-lg max-w-2xl relative overflow-hidden group">
                {/* Sci-Fi Corner Accents */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-400"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-400"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-400"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-400"></div>

                {/* Animated Scanline */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/5 to-transparent h-[200%] w-full -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out pointer-events-none"></div>

                <div className="flex items-center gap-4 mb-4">
                    <span className="text-xs font-mono text-cyan-400 border border-cyan-400/30 px-2 py-1 rounded">
                        0{index + 1} // SYSTEM_LOG
                    </span>
                    <div className="h-[1px] flex-1 bg-gradient-to-r from-cyan-400/50 to-transparent"></div>
                </div>

                <h1 className="text-5xl font-bold mb-4 font-mono tracking-tighter text-white uppercase" style={{ textShadow: `0 0 20px ${color}` }}>
                    {title}
                </h1>

                <p className="text-xl text-gray-300 mb-6 font-light leading-relaxed">
                    {description}
                </p>

                <div className="text-sm text-cyan-200/80 font-mono whitespace-pre-line bg-black/30 p-4 rounded border-l-2 border-cyan-500/50">
                    {details}
                </div>
            </div>
        </motion.div>
    );
};

export const Overlay = ({ data }) => {
    return (
        <div className="w-full">
            <div className="h-screen flex flex-col items-center justify-center pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="text-center"
                >
                    <h1 className="text-9xl font-black text-white tracking-widest uppercase mix-blend-overlay opacity-50">
                        VOYAGER
                    </h1>
                    <div className="text-cyan-400 font-mono text-sm tracking-[1em] mt-4 animate-pulse">
                        INITIALIZING SEQUENCE...
                    </div>
                </motion.div>
                <div className="absolute bottom-10 flex flex-col items-center gap-2">
                    <div className="w-[1px] h-10 bg-gradient-to-b from-cyan-400 to-transparent"></div>
                    <p className="text-xs font-mono text-cyan-400/70">SCROLL TO PROCEED</p>
                </div>
            </div>

            {data.map((item, index) => (
                <Section key={item.id} {...item} index={index} />
            ))}

            <div className="h-screen flex items-center justify-center pointer-events-none">
                <div className="bg-black/60 backdrop-blur-md p-10 border border-white/10 rounded-full text-center">
                    <h2 className="text-4xl font-bold text-white mb-2">DOCKING COMPLETE</h2>
                    <p className="text-cyan-400 font-mono">WELCOME HOME, COMMANDER.</p>
                </div>
            </div>
        </div>
    );
};
