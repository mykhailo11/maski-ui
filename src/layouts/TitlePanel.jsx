import Header, { headerType } from "../components/typography/Header";

const TitlePanel = ({ title, contentStyle, children }) => {
    return (
        <div className="util-spacing-y flex items-center">
            <Header label={title} type={headerType.title}/>
            <div className={`util-spacing-x ${contentStyle}`}>
                {children}
            </div>
        </div>
    );
};

export default TitlePanel;