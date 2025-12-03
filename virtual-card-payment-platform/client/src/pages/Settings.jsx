import { useState } from 'react';
import { FiUser, FiLock, FiGlobe, FiTrash2 } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

const Settings = () => {
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');
    const [loading, setLoading] = useState(false);

    const [profileData, setProfileData] = useState({
        first_name: user?.first_name || '',
        last_name: user?.last_name || '',
        phone_number: user?.phone_number || '',
        address: user?.address || ''
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await api.put('/users/profile', profileData);
            toast.success('Profile updated successfully');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            return toast.error('Passwords do not match');
        }

        setLoading(true);
        try {
            await api.put('/users/password', {
                currentPassword: passwordData.currentPassword,
                newPassword: passwordData.newPassword
            });
            toast.success('Password changed successfully');
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to change password');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteAccount = async () => {
        if (!window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
            return;
        }

        try {
            await api.delete('/users/account');
            toast.success('Account deleted successfully');
            logout();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to delete account');
        }
    };

    const tabs = [
        { id: 'profile', label: 'Profile', icon: FiUser },
        { id: 'security', label: 'Security', icon: FiLock },
        { id: 'preferences', label: 'Preferences', icon: FiGlobe }
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-heading font-bold text-neutral-900 dark:text-neutral-50">
                    Settings
                </h1>
                <p className="text-neutral-600 dark:text-neutral-400 mt-2">
                    Manage your account settings and preferences
                </p>
            </div>

            {/* Tabs */}
            <div className="border-b border-neutral-200 dark:border-dark-border">
                <div className="flex space-x-8">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 pb-4 border-b-2 transition-colors ${activeTab === tab.id
                                    ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                                    : 'border-transparent text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
                                }`}
                        >
                            <tab.icon size={20} />
                            <span className="font-medium">{tab.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Profile Tab */}
            {activeTab === 'profile' && (
                <Card>
                    <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-6">
                        Profile Information
                    </h2>
                    <form onSubmit={handleProfileUpdate} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <Input
                                label="First Name"
                                value={profileData.first_name}
                                onChange={(e) => setProfileData({ ...profileData, first_name: e.target.value })}
                                required
                            />
                            <Input
                                label="Last Name"
                                value={profileData.last_name}
                                onChange={(e) => setProfileData({ ...profileData, last_name: e.target.value })}
                                required
                            />
                        </div>

                        <Input
                            label="Email Address"
                            type="email"
                            value={user?.email}
                            disabled
                            className="bg-neutral-100 dark:bg-dark-border cursor-not-allowed"
                        />

                        <Input
                            label="Phone Number"
                            type="tel"
                            value={profileData.phone_number}
                            onChange={(e) => setProfileData({ ...profileData, phone_number: e.target.value })}
                            required
                        />

                        <Input
                            label="Address"
                            value={profileData.address}
                            onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                            required
                        />

                        <Button type="submit" loading={loading}>
                            Save Changes
                        </Button>
                    </form>
                </Card>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
                <div className="space-y-6">
                    <Card>
                        <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-6">
                            Change Password
                        </h2>
                        <form onSubmit={handlePasswordChange} className="space-y-6">
                            <Input
                                label="Current Password"
                                type="password"
                                value={passwordData.currentPassword}
                                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                                required
                            />

                            <Input
                                label="New Password"
                                type="password"
                                value={passwordData.newPassword}
                                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                                required
                            />

                            <Input
                                label="Confirm New Password"
                                type="password"
                                value={passwordData.confirmPassword}
                                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                                required
                            />

                            <Button type="submit" loading={loading}>
                                Update Password
                            </Button>
                        </form>
                    </Card>

                    <Card>
                        <h2 className="text-xl font-semibold text-red-600 mb-4">
                            Danger Zone
                        </h2>
                        <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                            Once you delete your account, there is no going back. Please be certain.
                        </p>
                        <Button variant="danger" icon={<FiTrash2 />} onClick={handleDeleteAccount}>
                            Delete Account
                        </Button>
                    </Card>
                </div>
            )}

            {/* Preferences Tab */}
            {activeTab === 'preferences' && (
                <Card>
                    <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-6">
                        Preferences
                    </h2>
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                                Language
                            </label>
                            <select className="w-full px-4 py-2.5 bg-white dark:bg-dark-card border border-neutral-300 dark:border-dark-border rounded-lg text-neutral-900 dark:text-neutral-100 focus:ring-2 focus:ring-primary-500">
                                <option value="en">English</option>
                                <option value="fr">Français</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                                Currency Display
                            </label>
                            <select className="w-full px-4 py-2.5 bg-white dark:bg-dark-card border border-neutral-300 dark:border-dark-border rounded-lg text-neutral-900 dark:text-neutral-100 focus:ring-2 focus:ring-primary-500">
                                <option value="XAF">XAF (Central African CFA Franc)</option>
                                <option value="USD">USD (US Dollar)</option>
                                <option value="EUR">EUR (Euro)</option>
                                <option value="GBP">GBP (British Pound)</option>
                            </select>
                        </div>

                        <Button>Save Preferences</Button>
                    </div>
                </Card>
            )}
        </div>
    );
};

export default Settings;