import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-dark-card border-t border-neutral-200 dark:border-dark-border mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-lg font-heading font-bold text-primary-600 dark:text-primary-400 mb-4">
                            InstaPay
                        </h3>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">
                            Secure virtual payment platform for Cameroon
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/" className="text-neutral-600 dark:text-neutral-400 hover:text-primary-600">Home</Link></li>
                            <li><Link to="/login" className="text-neutral-600 dark:text-neutral-400 hover:text-primary-600">Login</Link></li>
                            <li><Link to="/register" className="text-neutral-600 dark:text-neutral-400 hover:text-primary-600">Sign Up</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-4">Contact</h4>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">
                            Email: support@instapay.cm<br />
                            Yaounde, Cameroon
                        </p>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t border-neutral-200 dark:border-dark-border text-center text-sm text-neutral-600 dark:text-neutral-400">
                    © {new Date().getFullYear()} InstaPay. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;