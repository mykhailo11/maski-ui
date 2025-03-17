import Image from "../../../components/image/Image";
import Header, { headerType } from "../../../components/typography/Header";

const Show = ({ show }) => {
    return (
        <div className="flex util-gap-sm util-spacing-sm w-full border">
            <Image image={show.logo} className="w-[40%]" />
            <div className="flex flex-col util-gap-sm">
                <Header label={show.title} type={headerType.subheader} />
                <p>{show.description}</p>
            </div>
        </div>
    )
};

export default Show;