import Button from "../../../components/buttons/Button";
import Header, { headerType } from "../../../components/typography/Header";
import useTranslator from "../../../hooks/useTranslator";
import placeholder from "../../../assets/img-placeholder.svg";

const Welcome = () => {
    const translator = useTranslator();
    return (
        <div className="min-h-screen w-full util-spacing flex flex-col lg:flex-row items-center justify-center gap-40">
            <div className="flex flex-col gap-6">
                <Header label="theater" type={headerType.subheader}/>
                <Header label="theater-title" type={headerType.header}/>
                <p>{translator("welcome.theater-description")}</p>
                <Button label="see-more"/>
            </div>
            <img src={placeholder} className="w-[calc(100vh-5rem)]"/>
        </div>
    );
}

export default Welcome;