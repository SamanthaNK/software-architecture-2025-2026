import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiArrowLeft } from 'react-icons/fi';
import { toast } from 'react-toastify';
import api from '../services/api';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import AuthLayout from '../components/layout/AuthLayout';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await api.post('/auth/forgot-password', { email });
            setSent(true);
            toast.success('Password reset link sent to your email');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to send reset link');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Forgot Password?"
            subtitle="Enter your email to receive a password reset link"
        >
            {!sent ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Input
                        label="Email Address"
                        type="email"
                        icon={<FiMail />}
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <Button
                        type="submit"
                        className="w-full"
                        size="lg"
                        loading={loading}
                    >
                        Send Reset Link
                    </Button>
                </form>
            ) : (
                <div className="text-center py-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-mint-100 dark:bg-mint-900/30 text-mint-600 dark:text-mint-400 mb-4">
                        <FiMail size={32} />
                    </div>
                    <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-2">
                        Check Your Email
                    </h3>
                    <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                        We've sent a password reset link to {email}
                    </p>
                </div>
            )}

            <div className="mt-6 text-center">
                <Link to="/login" className="inline-flex items-center gap-2 text-sm text-mint-600 hover:text-mint-700">
                    <FiArrowLeft size={16} />
                    Back to login
                </Link>
            </div>
        </AuthLayout>
    );
};

export default ForgotPassword;