// src/components/common/LoadingSpinner.jsx
const LoadingSpinner = ({ size = 'md', className = '' }) => {
    const sizes = {
        sm: 'h-8 w-8 border-2',
        md: 'h-12 w-12 border-3',
        lg: 'h-16 w-16 border-4',
    };

    return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className={`animate-spin rounded-full spinner-mint ${sizes[size]} ${className}`} />
        </div>
    );
};

export default LoadingSpinner;