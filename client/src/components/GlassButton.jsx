import { motion } from 'framer-motion';

const GlassButton = ({ children, onClick, type = 'button', className = '', disabled = false }) => {
    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`glass-button px-6 py-2 rounded-xl font-semibold text-white ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
        >
            {children}
        </motion.button>
    );
};

export default GlassButton;
