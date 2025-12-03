const Card = ({ children, className = '', hover = false, padding = 'default', ...props }) => {
    const paddings = {
        none: '',
        sm: 'p-4',
        default: 'p-6',
        lg: 'p-8',
    };

    return (
        <div
            className={`
        bg-white dark:bg-dark-card
        border border-mint-200 dark:border-mint-800
        rounded-xl
        shadow-sm
        ${hover ? 'hover:shadow-lg transition-all duration-200' : ''}
        ${paddings[padding]}
        ${className}
      `}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;