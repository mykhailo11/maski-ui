import Image from "../../../components/image/Image";
import Header, { headerType } from "../../../components/typography/Header";
import useTranslator from "../../../hooks/useTranslator";

const Entry = ({ entry }) => {
    const translator = useTranslator();
    return (
        <div className="w-[30%] min-w-min max-w-[300px] border util-spacing flex flex-col items-center util-gap-sm">
            <Image image={entry.picture} className="w-full object-cover aspect-[3/2]"/>
            <Header label={entry.title} type={headerType.subheader} />
            {
                Object.entries(entry.attributes).map(
                    ([key, value]) => <div>
                        <span className="font-bold">{translator(key)}: </span>
                        {value}
                    </div>
                )
            }
        </div>
    )
};

export default Entry;