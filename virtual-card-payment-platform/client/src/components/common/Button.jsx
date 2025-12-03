import { forwardRef } from 'react';

const Button = forwardRef(({
    children,
    variant = 'primary',
    size = 'md',
    icon,
    loading = false,
    disabled = false,
    className = '',
    ...props
}, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-mint-600 hover:bg-mint-500 text-white focus:ring-mint-600 dark:bg-mint-400 dark:hover:bg-mint-500 dark:text-dark-bg',
        secondary: 'bg-light-surface text-light-text-primary border-2 border-mint-600 hover:bg-light-bg dark:bg-dark-card dark:text-dark-text-primary dark:border-mint-400 dark:hover:bg-mint-900/20 focus:ring-mint-500',
        danger: 'bg-red-500 hover:bg-red-600 text-white focus:ring-red-500',
        ghost: 'bg-transparent text-mint-600 hover:bg-mint-50 dark:text-mint-400 dark:hover:bg-mint-900/20 focus:ring-mint-500',
    };

    const sizes = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-4 py-2 text-base',
        lg: 'px-6 py-3 text-lg',
    };

    return (
        <button
            ref={ref}
            disabled={disabled || loading}
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {loading && (
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
            )}
            {children}
            {icon && <span className="ml-2">{icon}</span>}
        </button>
    );
});

Button.displayName = 'Button';
export default Button;