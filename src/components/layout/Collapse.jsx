const Collapse = ({ className, collapsed, preview, children }) => {
    return (
        <div className={`collapse ${className}`}>
            <input type="checkbox" checked={collapsed} />
            <div className="collapse-title">{preview}</div>
            <div className="collapse-content">
                {children}
            </div>
        </div>
    );
};

export default Collapse;