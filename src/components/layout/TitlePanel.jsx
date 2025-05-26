import Header, { headerType } from "../typography/Header";

const TitlePanel = ({ title, titleClassName, containerClassName, className, children}) => {
    return (
        <div className={`${containerClassName} util-spacing flex flex-col items-center util-gap-md`}>
            <Header label={title} type={headerType.title} className={`${titleClassName} break-all text-center`}/>
            <div className={`w-full ${className}`}>
                {children}
            </div>
        </div>
    );
};

export default TitlePanel;