import { useEffect, useState } from 'react';
import { FiUsers, FiActivity, FiDollarSign, FiCreditCard } from 'react-icons/fi';
import { toast } from 'react-toastify';
import api from '../../services/api';
import Card from '../../components/common/Card';
import { formatCurrency } from '../../utils/formatCurrency';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalTransactions: 0,
        totalVolume: 0,
        activeCards: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAdminStats();
    }, []);

    const fetchAdminStats = async () => {
        try {
            const [usersRes, transactionsRes] = await Promise.all([
                api.get('/users'),
                api.get('/transactions')
            ]);

            const totalVolume = transactionsRes.data.data?.transactions
                ?.filter(t => t.status === 'completed')
                ?.reduce((sum, t) => sum + t.amount, 0) || 0;

            setStats({
                totalUsers: usersRes.data.data?.pagination?.totalUsers || 0,
                totalTransactions: transactionsRes.data.data?.pagination?.totalTransactions || 0,
                totalVolume,
                activeCards: 0
            });
        } catch (error) {
            toast.error('Failed to fetch admin stats');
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
            <div>
                <h1 className="text-3xl font-heading font-bold text-neutral-900 dark:text-neutral-50">
                    Admin Dashboard
                </h1>
                <p className="text-neutral-600 dark:text-neutral-400 mt-2">
                    Platform overview and statistics
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card hover>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Users</p>
                            <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mt-1">
                                {stats.totalUsers}
                            </p>
                        </div>
                        <div className="h-12 w-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                            <FiUsers size={24} />
                        </div>
                    </div>
                </Card>

                <Card hover>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Transactions</p>
                            <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mt-1">
                                {stats.totalTransactions}
                            </p>
                        </div>
                        <div className="h-12 w-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                            <FiActivity size={24} />
                        </div>
                    </div>
                </Card>

                <Card hover>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">Transaction Volume</p>
                            <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mt-1">
                                {formatCurrency(stats.totalVolume)}
                            </p>
                        </div>
                        <div className="h-12 w-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                            <FiDollarSign size={24} />
                        </div>
                    </div>
                </Card>

                <Card hover>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">Active Cards</p>
                            <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mt-1">
                                {stats.activeCards}
                            </p>
                        </div>
                        <div className="h-12 w-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                            <FiCreditCard size={24} />
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default AdminDashboard;