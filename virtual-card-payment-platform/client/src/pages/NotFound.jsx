import { Link } from 'react-router-dom';
import { FiHome } from 'react-icons/fi';
import Button from '../components/common/Button';

const NotFound = () => {
    return (
        <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white dark:from-dark-bg dark:to-dark-card flex items-center justify-center p-4">
            <div className="text-center">
                <h1 className="text-9xl font-bold text-primary-600 dark:text-primary-400 mb-4">
                    404
                </h1>
                <h2 className="text-3xl font-semibold text-neutral-900 dark:text-neutral-50 mb-4">
                    Page Not Found
                </h2>
                <p className="text-neutral-600 dark:text-neutral-400 mb-8 max-w-md">
                    The page you're looking for doesn't exist or has been moved.
                </p>
                <Link to="/">
                    <Button icon={<FiHome />}>
                        Back to Home
                    </Button>
                </Link>
            </div>
        </div>
    );
};

export default NotFound;