import { useEffect, useState } from 'react';
import { FiSearch, FiFilter, FiArrowUpRight, FiArrowDownRight } from 'react-icons/fi';
import { toast } from 'react-toastify';
import api from '../../services/api';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { formatCurrency, formatDateTime } from '../../utils/formatCurrency';

const AdminTransactions = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: '',
        type: '',
        status: '',
        page: 1
    });
    const [pagination, setPagination] = useState(null);

    useEffect(() => {
        fetchTransactions();
    }, [filters.page, filters.type, filters.status]);

    const fetchTransactions = async () => {
        try {
            const params = new URLSearchParams();
            if (filters.type) params.append('type', filters.type);
            if (filters.status) params.append('status', filters.status);
            params.append('page', filters.page);
            params.append('limit', 20);

            const { data } = await api.get(`/transactions?${params}`);
            setTransactions(data.data.transactions);
            setPagination(data.data.pagination);
        } catch (error) {
            toast.error('Failed to fetch transactions');
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (transactionId, newStatus) => {
        if (!window.confirm(`Change transaction status to ${newStatus}?`)) {
            return;
        }

        try {
            await api.patch(`/transactions/${transactionId}/status`, { status: newStatus });
            toast.success('Transaction status updated');
            fetchTransactions();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update status');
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
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-heading font-bold text-neutral-900 dark:text-neutral-50">
                    Transaction Monitoring
                </h1>
                <p className="text-neutral-600 dark:text-neutral-400 mt-2">
                    Monitor and manage all platform transactions
                </p>
            </div>

            {/* Filters */}
            <Card>
                <div className="grid md:grid-cols-3 gap-4">
                    <Input
                        placeholder="Search by reference or user..."
                        icon={<FiSearch />}
                        value={filters.search}
                        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    />

                    <select
                        value={filters.type}
                        onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                        className="px-4 py-2.5 bg-white dark:bg-dark-card border border-neutral-300 dark:border-dark-border rounded-lg text-neutral-900 dark:text-neutral-100 focus:ring-2 focus:ring-primary-500"
                    >
                        <option value="">All Types</option>
                        <option value="wallet_topup">Wallet Top-up</option>
                        <option value="card_funding">Card Funding</option>
                        <option value="card_payment">Card Payment</option>
                        <option value="card_refund">Card Refund</option>
                    </select>

                    <select
                        value={filters.status}
                        onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                        className="px-4 py-2.5 bg-white dark:bg-dark-card border border-neutral-300 dark:border-dark-border rounded-lg text-neutral-900 dark:text-neutral-100 focus:ring-2 focus:ring-primary-500"
                    >
                        <option value="">All Status</option>
                        <option value="completed">Completed</option>
                        <option value="pending">Pending</option>
                        <option value="failed">Failed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>
            </Card>

            {/* Transactions Table */}
            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-neutral-200 dark:border-dark-border">
                                <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                                    Reference
                                </th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                                    User
                                </th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                                    Type
                                </th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                                    Amount
                                </th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                                    Status
                                </th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                                    Date
                                </th>
                                <th className="text-right py-3 px-4 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.map((transaction) => (
                                <tr key={transaction._id} className="border-b border-neutral-200 dark:border-dark-border hover:bg-neutral-50 dark:hover:bg-dark-border">
                                    <td className="py-3 px-4">
                                        <div className="flex items-center gap-2">
                                            {transaction.type.includes('topup') ? (
                                                <div className="h-8 w-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                                                    <FiArrowDownRight size={16} />
                                                </div>
                                            ) : (
                                                <div className="h-8 w-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                                                    <FiArrowUpRight size={16} />
                                                </div>
                                            )}
                                            <span className="text-sm font-mono text-neutral-900 dark:text-neutral-50">
                                                {transaction.reference_id}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="text-sm">
                                            <p className="font-medium text-neutral-900 dark:text-neutral-50">
                                                {transaction.user_id?.first_name} {transaction.user_id?.last_name}
                                            </p>
                                            <p className="text-neutral-500 dark:text-neutral-400">
                                                {transaction.user_id?.email}
                                            </p>
                                        </div>
                                    </td>
                                    <td className="py-3 px-4">
                                        <span className="text-sm text-neutral-900 dark:text-neutral-50">
                                            {transaction.type.replace(/_/g, ' ')}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4">
                                        <span className={`font-semibold ${transaction.type.includes('topup') || transaction.type.includes('refund')
                                            ? 'text-green-600'
                                            : 'text-red-600'
                                            }`}>
                                            {transaction.type.includes('topup') || transaction.type.includes('refund') ? '+' : '-'}
                                            {formatCurrency(transaction.amount)}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4">
                                        <span className={`text-xs px-2 py-1 rounded-full ${transaction.status === 'completed'
                                            ? 'bg-green-100 text-green-700'
                                            : transaction.status === 'pending'
                                                ? 'bg-yellow-100 text-yellow-700'
                                                : 'bg-red-100 text-red-700'
                                            }`}>
                                            {transaction.status}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4 text-sm text-neutral-600 dark:text-neutral-400">
                                        {formatDateTime(transaction.createdAt)}
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="flex items-center justify-end gap-2">
                                            {transaction.status === 'pending' && (
                                                <>
                                                    <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        onClick={() => handleStatusUpdate(transaction._id, 'completed')}
                                                    >
                                                        Approve
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="danger"
                                                        onClick={() => handleStatusUpdate(transaction._id, 'failed')}
                                                    >
                                                        Reject
                                                    </Button>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {pagination && pagination.totalPages > 1 && (
                    <div className="flex items-center justify-between mt-6 pt-6 border-t border-neutral-200 dark:border-dark-border">
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">
                            Page {pagination.currentPage} of {pagination.totalPages}
                        </p>
                        <div className="flex gap-2">
                            <Button
                                variant="secondary"
                                size="sm"
                                disabled={pagination.currentPage === 1}
                                onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
                            >
                                Previous
                            </Button>
                            <Button
                                variant="secondary"
                                size="sm"
                                disabled={pagination.currentPage === pagination.totalPages}
                                onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
                            >
                                Next
                            </Button>
                        </div>
                    </div>
                )}
            </Card>
        </div>
    );
};

export default AdminTransactions;