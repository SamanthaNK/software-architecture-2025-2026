import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FiCreditCard, FiDollarSign, FiShield, FiTrendingUp, FiCheck, FiArrowRight, FiZap, FiMenu, FiX, FiMoon, FiSun } from 'react-icons/fi';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Footer from '../components/layout/Footer';
import Logo from '../components/common/Logo';
import { useTheme } from '../context/ThemeContext';

const Landing = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { isDark, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const features = [
        {
            icon: <FiCreditCard size={32} />,
            title: 'Virtual Cards',
            description: 'Create and manage multiple virtual payment cards for secure online transactions.',
        },
        {
            icon: <FiDollarSign size={32} />,
            title: 'Easy Top-Up',
            description: 'Fund your wallet instantly using MTN Mobile Money or Orange Money.',
        },
        {
            icon: <FiShield size={32} />,
            title: 'Secure Payments',
            description: 'Bank-level security with encrypted transactions and fraud protection.',
        },
        {
            icon: <FiTrendingUp size={32} />,
            title: 'Transaction Tracking',
            description: 'Monitor all your transactions in real-time with detailed history.',
        },
    ];

    const steps = [
        { number: '01', title: 'Create Account', description: 'Sign up with your email and complete the simple verification process.' },
        { number: '02', title: 'Fund Wallet', description: 'Top up your XAF wallet using MTN or Orange Mobile Money.' },
        { number: '03', title: 'Create Virtual Card', description: 'Generate up to five virtual cards and set your spending limits.' },
        { number: '04', title: 'Start Shopping', description: 'Use your virtual card for secure online payments worldwide.' },
    ];

    return (
        <div className="min-h-screen bg-texture-light dark:bg-texture-dark bg-light-bg dark:bg-dark-bg">
            {/* Sticky Navbar */}
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 dark:bg-dark-card/90 backdrop-blur-lg shadow-lg' : 'bg-transparent'
                }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <Logo size="md" />

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center gap-8">
                            <a href="#features" className="text-neutral-700 dark:text-neutral-300 hover:text-mint-600 dark:hover:text-mint-400 transition-colors">Features</a>
                            <a href="#how-it-works" className="text-neutral-700 dark:text-neutral-300 hover:text-mint-600 dark:hover:text-mint-400 transition-colors">How It Works</a>
                            <a href="#faq" className="text-neutral-700 dark:text-neutral-300 hover:text-mint-600 dark:hover:text-mint-400 transition-colors">FAQ</a>

                            <button onClick={toggleTheme} className="p-2 text-mint-600 dark:text-mint-400">
                                {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
                            </button>

                            <Link to="/login">
                                <Button variant="ghost">Sign In</Button>
                            </Link>
                            <Link to="/register">
                                <Button icon={<FiArrowRight />}>Get Started</Button>
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-mint-600">
                            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden bg-white dark:bg-dark-card border-t border-mint-200 dark:border-mint-800">
                        <div className="px-4 py-6 space-y-4">
                            <a href="#features" className="block text-neutral-700 dark:text-neutral-300">Features</a>
                            <a href="#how-it-works" className="block text-neutral-700 dark:text-neutral-300">How It Works</a>
                            <a href="#faq" className="block text-neutral-700 dark:text-neutral-300">FAQ</a>
                            <Link to="/login"><Button variant="ghost" className="w-full">Sign In</Button></Link>
                            <Link to="/register"><Button className="w-full">Get Started</Button></Link>
                        </div>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-20 right-10 w-72 h-72 bg-mint-200/30 dark:bg-mint-800/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 left-10 w-96 h-96 bg-mint-300/20 dark:bg-mint-700/10 rounded-full blur-3xl"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="animate-fadeIn">
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-neutral-900 dark:text-neutral-50 mb-6 leading-tight">
                                Secure Virtual Payments Made <span className="text-mint-600 dark:text-mint-400">Simple</span>
                            </h1>

                            <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-8 leading-relaxed">
                                Create virtual payment cards, manage your digital wallet, and make secure online transactions across Cameroon and beyond.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                                <Link to="/register">
                                    <Button size="lg" icon={<FiArrowRight />} className="w-full sm:w-auto">
                                        Get Started Free
                                    </Button>
                                </Link>
                                <Link to="/login">
                                    <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                                        Sign In
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        {/* Hero Card */}
                        <div className="relative">
                            <div className="relative z-10 bg-white dark:bg-dark-card rounded-2xl shadow-2xl p-8 border border-mint-200 dark:border-mint-800">
                                <div className="space-y-6">
                                    {/* Virtual Card Display */}
                                    <div className="h-48 bg-gradient-to-br from-mint-400 via-mint-500 to-mint-600 rounded-xl p-6 text-white relative overflow-hidden">
                                        <div className="relative z-10">
                                            <div className="flex justify-between items-start mb-12">
                                                <div>
                                                    <p className="text-sm opacity-90">Virtual Card</p>
                                                    <p className="text-2xl font-bold mt-1">•••• 1234</p>
                                                </div>
                                                <div className="h-12 w-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                                    <FiZap size={24} />
                                                </div>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <div>
                                                    <p className="text-xs opacity-80">Valid Thru</p>
                                                    <p className="font-medium">12/26</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-xs opacity-80">CVV</p>
                                                    <p className="font-medium">•••</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Balance Display */}
                                    <div className="flex items-center justify-between p-4 bg-mint-50 dark:bg-mint-900/20 rounded-lg border border-mint-200 dark:border-mint-800">
                                        <div>
                                            <p className="text-sm text-neutral-600 dark:text-neutral-400">Wallet Balance</p>
                                            <p className="text-3xl font-bold text-mint-600 dark:text-mint-400">150,000 XAF</p>
                                        </div>
                                        <FiTrendingUp className="text-mint-600 dark:text-mint-400" size={32} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-neutral-900 dark:text-neutral-50 mb-4">
                            Everything You Need
                        </h2>
                        <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
                            Powerful features designed to make your online payments seamless and secure.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <Card key={index} hover className="text-center group">
                                <div className="inline-flex items-center justify-center h-16 w-16 rounded-xl bg-mint-100 dark:bg-mint-900/30 text-mint-600 dark:text-mint-400 mb-4 group-hover:scale-110 transition-transform">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-neutral-600 dark:text-neutral-400">
                                    {feature.description}
                                </p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section id="how-it-works" className="py-20 bg-mint-50/50 dark:bg-mint-950/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-neutral-900 dark:text-neutral-50 mb-4">
                            How It Works
                        </h2>
                        <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
                            Get started in minutes with our simple four-step process.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {steps.map((step, index) => (
                            <div key={index} className="relative">
                                {index < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-16 left-1/2 w-full h-0.5 bg-mint-300 dark:bg-mint-700" />
                                )}
                                <Card className="relative z-10 text-center group hover:shadow-xl transition-shadow">
                                    <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-mint-500 text-white text-2xl font-bold mb-4 group-hover:scale-110 transition-transform">
                                        {step.number}
                                    </div>
                                    <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-2">
                                        {step.title}
                                    </h3>
                                    <p className="text-neutral-600 dark:text-neutral-400">
                                        {step.description}
                                    </p>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl md:text-5xl font-heading font-bold text-neutral-900 dark:text-neutral-50 mb-4">
                        Ready to Get Started?
                    </h2>
                    <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
                        Join thousands of users making secure online payments with InstaPay.
                    </p>
                    <Link to="/register">
                        <Button size="lg" icon={<FiArrowRight />}>
                            Create Free Account
                        </Button>
                    </Link>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Landing;