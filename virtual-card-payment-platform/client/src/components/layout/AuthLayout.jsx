// src/components/layout/AuthLayout.jsx
import Logo from '../common/Logo';
import { FiZap } from 'react-icons/fi';

const AuthLayout = ({ children, title, subtitle }) => {
    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left Side - Branding */}
            <div className="hidden lg:flex flex-col justify-center items-center p-12 bg-gradient-to-br from-mint-500 via-mint-600 to-mint-700 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-texture-light opacity-10"></div>
                <div className="absolute top-20 right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 left-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

                <div className="relative z-10 text-center">
                    <div className="flex justify-center mb-6">
                        <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
                            <FiZap size={48} />
                        </div>
                    </div>
                    <h1 className="text-5xl font-heading font-bold mb-4">InstaPay</h1>
                    <p className="text-xl text-mint-100 mb-8">Lightning fast virtual payments</p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex flex-col justify-center items-center p-8 bg-texture-light dark:bg-texture-dark bg-light-bg dark:bg-dark-bg">
                <div className="w-full max-w-md">
                    <div className="lg:hidden mb-8 text-center">
                        <Logo size="lg" />
                    </div>

                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-heading font-bold text-neutral-900 dark:text-neutral-50 mb-2">
                            {title}
                        </h2>
                        <p className="text-neutral-600 dark:text-neutral-400">{subtitle}</p>
                    </div>

                    {children}
                </div>
            </div>
        </div>
    );
};
export default AuthLayout;