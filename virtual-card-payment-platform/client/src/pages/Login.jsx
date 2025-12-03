import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { FiMail, FiLock, FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import AuthLayout from '../components/layout/AuthLayout';

const Login = () => {
    const { login, user } = useAuth();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);

    if (user) {
        return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'} replace />;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await login(formData.email, formData.password);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout title="Welcome Back" subtitle="Sign in to your account to continue">
            <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                    label="Email Address"
                    type="email"
                    icon={<FiMail />}
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                />

                <Input
                    label="Password"
                    type="password"
                    icon={<FiLock />}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                />

                <div className="flex items-center justify-between">
                    <label className="flex items-center">
                        <input type="checkbox" className="rounded border-mint-300 text-mint-600 focus:ring-mint-500" />
                        <span className="ml-2 text-sm text-neutral-600 dark:text-neutral-400">Remember me</span>
                    </label>
                    <Link to="/forgot-password" className="text-sm text-mint-600 hover:text-mint-700">
                        Forgot password?
                    </Link>
                </div>

                <Button type="submit" className="w-full" size="lg" loading={loading} icon={<FiArrowRight />}>
                    Sign In
                </Button>
            </form>

            <div className="mt-6 text-center">
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-mint-600 hover:text-mint-700 font-medium">
                        Sign up
                    </Link>
                </p>
            </div>

            <div className="mt-6 text-center">
                <Link to="/" className="inline-flex items-center gap-2 text-sm text-mint-600 hover:text-mint-700">
                    <FiArrowLeft size={16} />
                    Back to Home
                </Link>
            </div>
        </AuthLayout>
    );
};

export default Login;