import { NavLink } from 'react-router-dom';
import { FiHome, FiDollarSign, FiActivity, FiSettings, FiUsers, FiBarChart2, FiX } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import Logo from '../common/Logo';

const Sidebar = ({ isOpen, onClose }) => {
    const { user } = useAuth();

    const userLinks = [
        { to: '/dashboard', icon: FiHome, label: 'Dashboard' },
        { to: '/wallet', icon: FiDollarSign, label: 'Wallet' },
        { to: '/transactions', icon: FiActivity, label: 'Transactions' },
        { to: '/settings', icon: FiSettings, label: 'Settings' },
    ];

    const adminLinks = [
        { to: '/admin/dashboard', icon: FiBarChart2, label: 'Dashboard' },
        { to: '/admin/users', icon: FiUsers, label: 'Users' },
        { to: '/admin/transactions', icon: FiActivity, label: 'Transactions' },
    ];

    const links = user?.role === 'admin' ? adminLinks : userLinks;

    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden transition-opacity duration-300"
                    onClick={onClose}
                />
            )}

            <aside
                className={`
          fixed top-0 left-0 z-50 h-screen w-64
          bg-white/95 dark:bg-dark-card/95 backdrop-blur-md
          border-r border-mint-200 dark:border-mint-800
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
            >
                <div className="h-16 flex items-center justify-between px-6 border-b border-mint-200 dark:border-mint-800">
                    <Logo size="md" />
                    <button
                        onClick={onClose}
                        className="lg:hidden text-mint-600 dark:text-mint-400 hover:text-mint-700"
                    >
                        <FiX size={24} />
                    </button>
                </div>

                <nav className="mt-6 px-3">
                    <div className="space-y-1">
                        {links.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                onClick={onClose}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive
                                        ? 'bg-mint-100 dark:bg-mint-900/30 text-mint-700 dark:text-mint-300 shadow-sm'
                                        : 'text-neutral-600 dark:text-neutral-400 hover:bg-mint-50 dark:hover:bg-mint-900/20'
                                    }`
                                }
                            >
                                <link.icon size={20} />
                                <span className="font-medium">{link.label}</span>
                            </NavLink>
                        ))}
                    </div>
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;