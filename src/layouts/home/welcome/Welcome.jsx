import Button from "../../../components/buttons/Button";
import Header, { headerType } from "../../../components/typography/Header";
import useTranslator from "../../../hooks/useTranslator";
import placeholder from "../../../assets/img-placeholder.svg";
import Image from "../../../components/image/Image";
import { Link } from "react-router-dom";
import { useContext } from "react";
import LayoutContext from "../../LayoutContext";

const Welcome = () => {
    const translator = useTranslator();
    const { layoutContext } = useContext(LayoutContext);
    return (
        <div style={{ minHeight: `calc(100vh - ${layoutContext.headerHeight}px + 0.5rem + 100px)` }} className="comp-welcome w-full util-spacing util-switch items-center justify-center util-gap">
            <div className="items-center lg:items-start flex flex-col util-gap-sm">
                <Header className="util-side-shadow text-[var(--clr-red)] text-center" label="theater-title" type={headerType.title}/>
                <p>{translator("welcome.theater-description")}</p>
                <Link to="/theater"><Button label="see-more"/></Link>
            </div>
            <Image image="/teatr-group.png" className="h-[30vh] lg:h-[calc(80vh-60px)] lg:w-[calc(100vh-2*var(--util-spacing))]"/>
        </div>
    );
}

export default Welcome;