import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { FiLock, FiArrowRight } from 'react-icons/fi';
import { toast } from 'react-toastify';
import api from '../services/api';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import AuthLayout from '../components/layout/AuthLayout';

const ResetPassword = () => {
    const { resetToken } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        password: '',
        confirmPassword: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            return toast.error('Passwords do not match');
        }

        if (formData.password.length < 6) {
            return toast.error('Password must be at least 6 characters');
        }

        setLoading(true);
        try {
            await api.put(`/auth/reset-password/${resetToken}`, {
                password: formData.password
            });
            toast.success('Password reset successful!');
            navigate('/login');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to reset password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Reset Password"
            subtitle="Enter your new password below"
        >
            <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                    label="New Password"
                    type="password"
                    icon={<FiLock />}
                    placeholder="Minimum 6 characters"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                />

                <Input
                    label="Confirm Password"
                    type="password"
                    icon={<FiLock />}
                    placeholder="Re-enter password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    required
                />

                <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    loading={loading}
                    icon={<FiArrowRight />}
                >
                    Reset Password
                </Button>
            </form>

            <div className="mt-6 text-center">
                <Link to="/login" className="text-sm text-mint-600 hover:text-mint-700">
                    Back to login
                </Link>
            </div>

            <div className="mt-6 text-center">
                <Link
                    to="/"
                    className="text-sm text-text-muted dark:text-neutral-500 hover:text-text-secondary dark:hover:text-neutral-400 flex items-center justify-center space-x-2 transition-colors duration-300"
                >
                    <i className="bi bi-arrow-left"></i>
                    <span>Back to Home</span>
                </Link>
            </div>
        </AuthLayout>
    );
};

export default ResetPassword;