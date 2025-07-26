import Tab from "../../../components/buttons/Tab";
import Image from "../../../components/image/Image";
import placeholder from "../../../assets/img-placeholder.svg";

const Show = ({ show }) => {
    return (
        <div className="w-full flex flex-col items-center">
            <Image image={show.previews[0] ?? placeholder} className="aspect-[3/2] w-[100%] rounded-2xl border-4 border-[var(--clr-yellow-200)]" />
            <div className="mt-[-15px] text-white text-center bg-[var(--clr-red)] w-[95%] rounded-2xl util-spacing-tiny border-2 border-[var(--clr-yellow-200)]">
                <Tab label={show.title} link={`/shows#show${show.id}`} />
            </div>
        </div>
    )
};

export default Show;