import { useEffect, useState } from 'react';
import { FiDollarSign, FiPlus, FiClock } from 'react-icons/fi';
import { toast } from 'react-toastify';
import api from '../services/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Modal from '../components/common/Modal';
import { formatCurrency, formatDateTime } from '../utils/formatCurrency';

const Wallet = () => {
    const [wallet, setWallet] = useState(null);
    const [topupHistory, setTopupHistory] = useState([]);
    const [showTopupModal, setShowTopupModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [topupData, setTopupData] = useState({
        amount: '',
        payment_method: 'MTN',
        phone_number: '+237'
    });

    useEffect(() => {
        fetchWalletData();
    }, []);

    const fetchWalletData = async () => {
        try {
            const [walletRes, historyRes] = await Promise.all([
                api.get('/wallet'),
                api.get('/wallet/history')
            ]);

            setWallet(walletRes.data.data);
            setTopupHistory(historyRes.data.data?.transactions || []);
        } catch (error) {
            toast.error('Failed to fetch wallet data');
        } finally {
            setLoading(false);
        }
    };

    const handleTopup = async (e) => {
        e.preventDefault();

        if (parseInt(topupData.amount) < 500) {
            return toast.error('Minimum top-up amount is 500 XAF');
        }

        try {
            const endpoint = topupData.payment_method === 'MTN' ? '/wallet/topup/mtn' : '/wallet/topup/orange';
            await api.post(endpoint, {
                amount: parseInt(topupData.amount),
                phone_number: topupData.phone_number
            });

            toast.success('Top-up initiated! Complete payment on your phone');
            setShowTopupModal(false);
            setTopupData({ amount: '', payment_method: 'MTN', phone_number: '+237' });
            fetchWalletData();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Top-up failed');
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
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-heading font-bold text-neutral-900 dark:text-neutral-50">
                        My Wallet
                    </h1>
                    <p className="text-neutral-600 dark:text-neutral-400 mt-2">
                        Manage your wallet balance and top-up history
                    </p>
                </div>
                <Button icon={<FiPlus />} onClick={() => setShowTopupModal(true)}>
                    Top-Up Wallet
                </Button>
            </div>

            {/* Wallet Balance Card */}
            <Card className="bg-gradient-to-br from-primary-500 to-primary-600 border-0">
                <div className="flex items-center justify-between text-white">
                    <div>
                        <p className="text-primary-100 mb-2">Available Balance</p>
                        <h2 className="text-4xl font-bold">{formatCurrency(wallet?.balance || 0)}</h2>
                    </div>
                    <div className="h-16 w-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <FiDollarSign size={32} />
                    </div>
                </div>
            </Card>

            {/* Top-up History */}
            <Card>
                <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-6">
                    Top-Up History
                </h2>

                {topupHistory.length === 0 ? (
                    <div className="text-center py-12">
                        <FiClock className="mx-auto h-12 w-12 text-neutral-400 mb-4" />
                        <p className="text-neutral-600 dark:text-neutral-400">No top-up history yet</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {topupHistory.map((topup) => (
                            <div
                                key={topup._id}
                                className="flex items-center justify-between p-4 rounded-lg border border-neutral-200 dark:border-dark-border"
                            >
                                <div>
                                    <p className="font-medium text-neutral-900 dark:text-neutral-50">
                                        {topup.payment_method} Mobile Money
                                    </p>
                                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                                        {formatDateTime(topup.createdAt)}
                                    </p>
                                    <p className="text-xs text-neutral-400 mt-1">
                                        Ref: {topup.reference_id}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-green-600">
                                        +{formatCurrency(topup.amount)}
                                    </p>
                                    <span className={`text-xs px-2 py-1 rounded-full ${topup.status === 'completed'
                                            ? 'bg-green-100 text-green-700'
                                            : topup.status === 'pending'
                                                ? 'bg-yellow-100 text-yellow-700'
                                                : 'bg-red-100 text-red-700'
                                        }`}>
                                        {topup.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </Card>

            {/* Top-up Modal */}
            <Modal
                isOpen={showTopupModal}
                onClose={() => setShowTopupModal(false)}
                title="Top-Up Wallet"
            >
                <form onSubmit={handleTopup} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                            Payment Method
                        </label>
                        <select
                            value={topupData.payment_method}
                            onChange={(e) => setTopupData({ ...topupData, payment_method: e.target.value })}
                            className="w-full px-4 py-2.5 bg-white dark:bg-dark-card border border-neutral-300 dark:border-dark-border rounded-lg text-neutral-900 dark:text-neutral-100 focus:ring-2 focus:ring-primary-500"
                        >
                            <option value="MTN">MTN Mobile Money</option>
                            <option value="Orange">Orange Money</option>
                        </select>
                    </div>

                    <Input
                        label="Amount (XAF)"
                        type="number"
                        placeholder="Min. 500 XAF"
                        value={topupData.amount}
                        onChange={(e) => setTopupData({ ...topupData, amount: e.target.value })}
                        required
                    />

                    <Input
                        label="Phone Number"
                        type="tel"
                        placeholder="+237XXXXXXXXX"
                        value={topupData.phone_number}
                        onChange={(e) => setTopupData({ ...topupData, phone_number: e.target.value })}
                        required
                    />

                    <Button type="submit" className="w-full">
                        Continue
                    </Button>
                </form>
            </Modal>
        </div>
    );
};

export default Wallet;