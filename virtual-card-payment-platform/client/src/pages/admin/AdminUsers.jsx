import { useEffect, useState } from 'react';
import { FiSearch, FiEye, FiPause, FiPlay } from 'react-icons/fi';
import { toast } from 'react-toastify';
import api from '../../services/api';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';
import { formatDate } from '../../utils/formatCurrency';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedUser, setSelectedUser] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [filters, setFilters] = useState({
        search: '',
        status: '',
        page: 1
    });
    const [pagination, setPagination] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, [filters.page, filters.status]);

    const fetchUsers = async () => {
        try {
            const params = new URLSearchParams();
            if (filters.search) params.append('search', filters.search);
            if (filters.status) params.append('status', filters.status);
            params.append('page', filters.page);

            const { data } = await api.get(`/users?${params}`);
            setUsers(data.data.users);
            setPagination(data.data.pagination);
        } catch (error) {
            toast.error('Failed to fetch users');
        } finally {
            setLoading(false);
        }
    };

    const handleViewUser = async (userId) => {
        try {
            const { data } = await api.get(`/users/${userId}`);
            setSelectedUser(data.data);
            setShowModal(true);
        } catch (error) {
            toast.error('Failed to fetch user details');
        }
    };

    const handleToggleStatus = async (userId, currentStatus) => {
        const newStatus = currentStatus === 'active' ? 'suspended' : 'active';

        if (!window.confirm(`Are you sure you want to ${newStatus === 'suspended' ? 'suspend' : 'activate'} this user?`)) {
            return;
        }

        try {
            await api.patch(`/users/${userId}/status`, { status: newStatus });
            toast.success(`User ${newStatus === 'suspended' ? 'suspended' : 'activated'} successfully`);
            fetchUsers();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update user status');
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
                    User Management
                </h1>
                <p className="text-neutral-600 dark:text-neutral-400 mt-2">
                    Manage platform users and their accounts
                </p>
            </div>

            {/* Filters */}
            <Card>
                <div className="grid md:grid-cols-3 gap-4">
                    <Input
                        placeholder="Search by name, email, or phone..."
                        icon={<FiSearch />}
                        value={filters.search}
                        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    />

                    <select
                        value={filters.status}
                        onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                        className="px-4 py-2.5 bg-white dark:bg-dark-card border border-neutral-300 dark:border-dark-border rounded-lg text-neutral-900 dark:text-neutral-100 focus:ring-2 focus:ring-primary-500"
                    >
                        <option value="">All Status</option>
                        <option value="active">Active</option>
                        <option value="suspended">Suspended</option>
                    </select>

                    <Button onClick={fetchUsers}>
                        Search
                    </Button>
                </div>
            </Card>

            {/* Users Table */}
            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-neutral-200 dark:border-dark-border">
                                <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                                    User
                                </th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                                    Contact
                                </th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                                    Status
                                </th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                                    Joined
                                </th>
                                <th className="text-right py-3 px-4 text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id} className="border-b border-neutral-200 dark:border-dark-border hover:bg-neutral-50 dark:hover:bg-dark-border">
                                    <td className="py-3 px-4">
                                        <div>
                                            <p className="font-medium text-neutral-900 dark:text-neutral-50">
                                                {user.first_name} {user.last_name}
                                            </p>
                                            <p className="text-sm text-neutral-500 dark:text-neutral-400">
                                                {user.role}
                                            </p>
                                        </div>
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="text-sm">
                                            <p className="text-neutral-900 dark:text-neutral-50">{user.email}</p>
                                            <p className="text-neutral-500 dark:text-neutral-400">{user.phone_number}</p>
                                        </div>
                                    </td>
                                    <td className="py-3 px-4">
                                        <span className={`text-xs px-2 py-1 rounded-full ${user.status === 'active'
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-red-100 text-red-700'
                                            }`}>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4 text-sm text-neutral-600 dark:text-neutral-400">
                                        {formatDate(user.createdAt)}
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => handleViewUser(user.id)}
                                                className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 transition-colors"
                                                title="View Details"
                                            >
                                                <FiEye size={18} />
                                            </button>
                                            {user.role !== 'admin' && (
                                                <button
                                                    onClick={() => handleToggleStatus(user.id, user.status)}
                                                    className={`p-2 transition-colors ${user.status === 'active'
                                                        ? 'text-neutral-600 dark:text-neutral-400 hover:text-red-600'
                                                        : 'text-neutral-600 dark:text-neutral-400 hover:text-green-600'
                                                        }`}
                                                    title={user.status === 'active' ? 'Suspend User' : 'Activate User'}
                                                >
                                                    {user.status === 'active' ? <FiPause size={18} /> : <FiPlay size={18} />}
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {/* Pagination */}
                {
                    pagination && pagination.totalPages > 1 && (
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
                    )
                }
            </Card >

            {/* User Details Modal */}
            {
                selectedUser && (
                    <Modal
                        isOpen={showModal}
                        onClose={() => {
                            setShowModal(false);
                            setSelectedUser(null);
                        }}
                        title="User Details"
                    >
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Name</p>
                                    <p className="font-medium text-neutral-900 dark:text-neutral-50">
                                        {selectedUser.user.first_name} {selectedUser.user.last_name}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Email</p>
                                    <p className="font-medium text-neutral-900 dark:text-neutral-50">
                                        {selectedUser.user.email}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Phone</p>
                                    <p className="font-medium text-neutral-900 dark:text-neutral-50">
                                        {selectedUser.user.phone_number}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Status</p>
                                    <p className="font-medium text-neutral-900 dark:text-neutral-50">
                                        {selectedUser.user.status}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Joined</p>
                                    <p className="font-medium text-neutral-900 dark:text-neutral-50">
                                        {formatDate(selectedUser.user.createdAt)}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Transactions</p>
                                    <p className="font-medium text-neutral-900 dark:text-neutral-50">
                                        {selectedUser.statistics?.transactions?.length || 0}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Modal>
                )
            }
        </div >
    );
};
export default AdminUsers;