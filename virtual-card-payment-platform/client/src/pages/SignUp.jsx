import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { FiMail, FiLock, FiUser, FiPhone, FiMapPin, FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import AuthLayout from '../components/layout/AuthLayout';

const SignUp = () => {
    const { register, user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone_number: '+237',
        address: '',
        password: '',
        confirmPassword: '',
        language_preference: 'en'
    });

    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            return alert('Passwords do not match');
        }

        if (!formData.phone_number.match(/^\+237[0-9]{9}$/)) {
            return alert('Phone number must be in format +237XXXXXXXXX');
        }

        setLoading(true);
        try {
            const { confirmPassword, ...userData } = formData;
            await register(userData);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <AuthLayout
            title="Create Account"
            subtitle="Join thousands making secure online payments"
            maxWidth="max-w-2xl"
        >
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <Input
                        label="First Name"
                        type="text"
                        name="first_name"
                        icon={<FiUser />}
                        placeholder="Kim"
                        value={formData.first_name}
                        onChange={handleChange}
                        required
                    />

                    <Input
                        label="Last Name"
                        type="text"
                        name="last_name"
                        icon={<FiUser />}
                        placeholder="Namjoon"
                        value={formData.last_name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <Input
                    label="Email Address"
                    type="email"
                    name="email"
                    icon={<FiMail />}
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <Input
                    label="Phone Number"
                    type="tel"
                    name="phone_number"
                    icon={<FiPhone />}
                    placeholder="+237XXXXXXXXX"
                    value={formData.phone_number}
                    onChange={handleChange}
                    required
                />

                <Input
                    label="Address"
                    type="text"
                    name="address"
                    icon={<FiMapPin />}
                    placeholder="Yaounde, Cameroon"
                    value={formData.address}
                    onChange={handleChange}
                    required
                />

                <div className="grid md:grid-cols-2 gap-6">
                    <Input
                        label="Password"
                        type="password"
                        name="password"
                        icon={<FiLock />}
                        placeholder="Minimum 6 characters"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <Input
                        label="Confirm Password"
                        type="password"
                        name="confirmPassword"
                        icon={<FiLock />}
                        placeholder="Re-enter password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                        Language Preference
                    </label>
                    <select
                        name="language_preference"
                        value={formData.language_preference}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-white dark:bg-dark-card border border-neutral-300 dark:border-dark-border rounded-lg text-neutral-900 dark:text-neutral-100 focus:ring-2 focus:ring-mint-500 focus:border-transparent"
                    >
                        <option value="en">English</option>
                        <option value="fr">Français</option>
                    </select>
                </div>

                <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    loading={loading}
                    icon={<FiArrowRight />}
                >
                    Create Account
                </Button>
            </form>

            <div className="mt-6 text-center">
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Already have an account?{' '}
                    <Link to="/login" className="text-mint-600 hover:text-mint-700 font-medium">
                        Sign in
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

export default SignUp;