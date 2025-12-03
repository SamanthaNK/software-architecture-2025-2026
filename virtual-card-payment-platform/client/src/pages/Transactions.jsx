import { useEffect, useState } from 'react';
import { FiSearch, FiFilter, FiDownload, FiArrowUpRight, FiArrowDownRight } from 'react-icons/fi';
import { toast } from 'react-toastify';
import api from '../services/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { formatCurrency, formatDateTime } from '../utils/formatCurrency';

const Transactions = () => {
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

    const handleExport = async (format) => {
        try {
            toast.info(`Exporting transactions as ${format.toUpperCase()}...`);
            // will be implemented later
        } catch (error) {
            toast.error('Export failed');
        }
    };

    const getTransactionIcon = (type) => {
        return type.includes('topup') ? (
            <div className="h-10 w-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                <FiArrowDownRight size={20} />
            </div>
        ) : (
            <div className="h-10 w-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                <FiArrowUpRight size={20} />
            </div>
        );
    };

    const getStatusBadge = (status) => {
        const styles = {
            completed: 'bg-green-100 text-green-700',
            pending: 'bg-yellow-100 text-yellow-700',
            failed: 'bg-red-100 text-red-700',
            cancelled: 'bg-gray-100 text-gray-700'
        };
        return (
            <span className={`text-xs px-2 py-1 rounded-full ${styles[status] || styles.pending}`}>
                {status}
            </span>
        );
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
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-heading font-bold text-neutral-900 dark:text-neutral-50">
                        Transactions
                    </h1>
                    <p className="text-neutral-600 dark:text-neutral-400 mt-2">
                        View and manage your transaction history
                    </p>
                </div>
            </div>

            {/* Filters */}
            <Card>
                <div className="grid md:grid-cols-4 gap-4">
                    <Input
                        placeholder="Search transactions..."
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

                    <div className="flex gap-2">
                        <Button variant="secondary" onClick={() => handleExport('pdf')} className="flex-1">
                            <FiDownload className="mr-2" />
                            PDF
                        </Button>
                        <Button variant="secondary" onClick={() => handleExport('csv')} className="flex-1">
                            <FiDownload className="mr-2" />
                            CSV
                        </Button>
                    </div>
                </div>
            </Card>

            {/* Transactions List */}
            <Card>
                {transactions.length === 0 ? (
                    <div className="text-center py-12">
                        <FiFilter className="mx-auto h-12 w-12 text-neutral-400 mb-4" />
                        <p className="text-neutral-600 dark:text-neutral-400">No transactions found</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {transactions.map((transaction) => (
                            <div
                                key={transaction._id}
                                className="flex items-center justify-between p-4 rounded-lg border border-neutral-200 dark:border-dark-border hover:bg-neutral-50 dark:hover:bg-dark-border transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    {getTransactionIcon(transaction.type)}
                                    <div>
                                        <p className="font-medium text-neutral-900 dark:text-neutral-50">
                                            {transaction.description || transaction.type.replace(/_/g, ' ')}
                                        </p>
                                        {transaction.merchant_name && (
                                            <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                                {transaction.merchant_name}
                                            </p>
                                        )}
                                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                                            {formatDateTime(transaction.createdAt)}
                                        </p>
                                        <p className="text-xs text-neutral-400 mt-1">
                                            Ref: {transaction.reference_id}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className={`font-semibold ${transaction.type.includes('topup') || transaction.type.includes('refund')
                                            ? 'text-green-600'
                                            : 'text-red-600'
                                        }`}>
                                        {transaction.type.includes('topup') || transaction.type.includes('refund') ? '+' : '-'}
                                        {formatCurrency(transaction.amount)}
                                    </p>
                                    <div className="mt-1">
                                        {getStatusBadge(transaction.status)}
                                    </div>
                                    {transaction.payment_method && (
                                        <p className="text-xs text-neutral-400 mt-1">
                                            {transaction.payment_method}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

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

export default Transactions;