import { FiMenu, FiMoon, FiSun, FiBell, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Link } from 'react-router-dom';
import Logo from '../common/Logo';

const Navbar = ({ onMenuClick, transparent = false }) => {
    const { user, logout } = useAuth();
    const { isDark, toggleTheme } = useTheme();

    return (
        <nav className={`fixed top-0 left-0 right-0 z-40 h-16 border-b transition-all duration-300 ${transparent
                ? 'bg-white/80 dark:bg-dark-card/80 backdrop-blur-md border-neutral-200/50 dark:border-dark-border/50'
                : 'bg-white dark:bg-dark-card border-neutral-200 dark:border-dark-border'
            }`}>
            <div className="h-full px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-full">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onMenuClick}
                            className="lg:hidden text-mint-600 dark:text-mint-400 hover:text-mint-700 dark:hover:text-mint-300"
                        >
                            <FiMenu size={24} />
                        </button>
                        <Link to="/dashboard">
                            <Logo size="md" />
                        </Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 text-mint-600 dark:text-mint-400 hover:text-mint-700 dark:hover:text-mint-300 transition-colors"
                        >
                            {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
                        </button>

                        <button className="p-2 text-mint-600 dark:text-mint-400 hover:text-mint-700 dark:hover:text-mint-300 transition-colors relative">
                            <FiBell size={20} />
                            <span className="absolute top-1 right-1 h-2 w-2 bg-mint-500 rounded-full"></span>
                        </button>

                        <div className="flex items-center gap-3 pl-3 border-l border-mint-200 dark:border-mint-700">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                                    {user?.first_name} {user?.last_name}
                                </p>
                                <p className="text-xs text-mint-600 dark:text-mint-400">
                                    {user?.role === 'admin' ? 'Administrator' : 'User'}
                                </p>
                            </div>
                            <button
                                onClick={logout}
                                className="p-2 text-mint-600 dark:text-mint-400 hover:text-red-500 transition-colors"
                                title="Logout"
                            >
                                <FiLogOut size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;