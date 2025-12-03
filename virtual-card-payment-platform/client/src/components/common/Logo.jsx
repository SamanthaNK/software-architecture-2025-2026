// src/components/common/Logo.jsx
import { FiZap } from 'react-icons/fi';

const Logo = ({ size = 'md', showText = true }) => {
    const sizes = {
        sm: { icon: 20, text: 'text-lg' },
        md: { icon: 24, text: 'text-xl' },
        lg: { icon: 32, text: 'text-3xl' },
    };

    return (
        <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-mint-500 to-mint-700 p-2 rounded-lg">
                <FiZap size={sizes[size].icon} className="text-white" />
            </div>
            {showText && (
                <h1 className={`${sizes[size].text} font-heading font-bold bg-gradient-to-r from-mint-600 dark:from-white to-mint-500 dark:to-gray-300 bg-clip-text text-transparent`}>
                    InstaPay
                </h1>
            )}
        </div>
    );
};

export default Logo;