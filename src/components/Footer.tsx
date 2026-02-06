
import { Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-950 py-8 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <p className="flex items-center justify-center gap-2 text-slate-500">
                    Created with <Heart size={16} className="text-red-500 fill-current" /> by <span className="text-white font-medium">Bairavan</span>
                </p>
                <p className="text-slate-600 text-sm mt-2">© {new Date().getFullYear()} All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
