import TitlePanel from "../../../components/layout/TitlePanel";
import Image from "../../../components/image/Image";
import Header, { headerType } from "../../../components/typography/Header";
import { api } from "../../../service/Service";
import useContentFetch from "../../../hooks/useContentFetch";
import Loading from "../../../components/layout/Loading";

const Info = () => {
    const theater = useContentFetch("theater");
    const restaurant = useContentFetch("restaurant");

    return (
        <TitlePanel title="theater" className="util-gap-md flex flex-col items-center" containerClassName="min-h-screen">
            <Image image={api.documents.getPreview("theater")} className="comp-framed-img w-full max-w-[800px]" />
            <Loading loaded={theater.loaded}>
                <div className="whitespace-pre-wrap max-w-[1200px]">{theater.content}</div>
            </Loading>
            <Header label="restaurant" type={headerType.title} className="text-black text-center" />
            <Loading loaded={restaurant.loaded}>
                <div className="whitespace-pre-wrap max-w-[1200px]">{restaurant.content}</div>
            </Loading>
            <Image image={api.documents.getPreview("restaurant")} className="comp-framed-img w-full max-w-[800px]" />
        </TitlePanel>
    );
};

export default Info;