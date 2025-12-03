import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiDollarSign, FiCreditCard, FiActivity, FiPlus, FiArrowUpRight, FiArrowDownRight } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { formatCurrency, formatDateTime } from '../utils/formatCurrency';

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        walletBalance: 0,
        cardCount: 0,
        transactionCount: 0
    });
    const [recentTransactions, setRecentTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [walletRes, transactionsRes] = await Promise.all([
                api.get('/wallet'),
                api.get('/transactions?limit=5')
            ]);

            setStats({
                walletBalance: walletRes.data.data?.balance || 0,
                cardCount: 0, // Will be updated when cards endpoint is available
                transactionCount: transactionsRes.data.data?.pagination?.totalTransactions || 0
            });

            setRecentTransactions(transactionsRes.data.data?.transactions || []);
        } catch (error) {
            console.error('Failed to fetch dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500" />
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Welcome Header */}
            <div>
                <h1 className="text-3xl font-heading font-bold text-neutral-900 dark:text-neutral-50">
                    Welcome back, {user?.first_name}!
                </h1>
                <p className="text-neutral-600 dark:text-neutral-400 mt-2">
                    Here's what's happening with your account today
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-6">
                <Card hover>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">Wallet Balance</p>
                            <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mt-1">
                                {formatCurrency(stats.walletBalance)}
                            </p>
                        </div>
                        <div className="h-12 w-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                            <FiDollarSign size={24} />
                        </div>
                    </div>
                    <Link to="/wallet">
                        <Button variant="ghost" size="sm" className="mt-4 w-full">
                            View Wallet
                        </Button>
                    </Link>
                </Card>

                <Card hover>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">Virtual Cards</p>
                            <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mt-1">
                                {stats.cardCount}
                            </p>
                        </div>
                        <div className="h-12 w-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                            <FiCreditCard size={24} />
                        </div>
                    </div>
                    <Button variant="ghost" size="sm" className="mt-4 w-full">
                        Manage Cards
                    </Button>
                </Card>

                <Card hover>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">Transactions</p>
                            <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mt-1">
                                {stats.transactionCount}
                            </p>
                        </div>
                        <div className="h-12 w-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                            <FiActivity size={24} />
                        </div>
                    </div>
                    <Link to="/transactions">
                        <Button variant="ghost" size="sm" className="mt-4 w-full">
                            View All
                        </Button>
                    </Link>
                </Card>
            </div>

            {/* Quick Actions */}
            <Card>
                <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-4">
                    Quick Actions
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                    <Link to="/wallet">
                        <Button className="w-full" icon={<FiPlus />}>
                            Top-Up Wallet
                        </Button>
                    </Link>
                    <Button variant="secondary" className="w-full" icon={<FiCreditCard />}>
                        Create Virtual Card
                    </Button>
                </div>
            </Card>

            {/* Recent Transactions */}
            <Card>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50">
                        Recent Transactions
                    </h2>
                    <Link to="/transactions" className="text-sm text-primary-600 hover:text-primary-700">
                        View all →
                    </Link>
                </div>

                {recentTransactions.length === 0 ? (
                    <div className="text-center py-12">
                        <FiActivity className="mx-auto h-12 w-12 text-neutral-400 mb-4" />
                        <p className="text-neutral-600 dark:text-neutral-400">No transactions yet</p>
                        <p className="text-sm text-neutral-500 dark:text-neutral-500 mt-1">
                            Start by topping up your wallet
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {recentTransactions.map((transaction) => (
                            <div
                                key={transaction._id}
                                className="flex items-center justify-between p-4 rounded-lg border border-neutral-200 dark:border-dark-border hover:bg-neutral-50 dark:hover:bg-dark-border transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`h-10 w-10 rounded-full flex items-center justify-center ${transaction.type.includes('topup')
                                            ? 'bg-green-100 text-green-600'
                                            : 'bg-red-100 text-red-600'
                                        }`}>
                                        {transaction.type.includes('topup') ? (
                                            <FiArrowDownRight size={20} />
                                        ) : (
                                            <FiArrowUpRight size={20} />
                                        )}
                                    </div>
                                    <div>
                                        <p className="font-medium text-neutral-900 dark:text-neutral-50">
                                            {transaction.description || transaction.type.replace('_', ' ')}
                                        </p>
                                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                                            {formatDateTime(transaction.createdAt)}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className={`font-semibold ${transaction.type.includes('topup')
                                            ? 'text-green-600'
                                            : 'text-red-600'
                                        }`}>
                                        {transaction.type.includes('topup') ? '+' : '-'}{formatCurrency(transaction.amount)}
                                    </p>
                                    <span className={`text-xs px-2 py-1 rounded-full ${transaction.status === 'completed'
                                            ? 'bg-green-100 text-green-700'
                                            : transaction.status === 'pending'
                                                ? 'bg-yellow-100 text-yellow-700'
                                                : 'bg-red-100 text-red-700'
                                        }`}>
                                        {transaction.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </Card>
        </div>
    );
};

export default Dashboard;