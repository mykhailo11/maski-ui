import Image from "../../../components/image/Image";
import Header, { headerType } from "../../../components/typography/Header";
import useTranslator from "../../../hooks/useTranslator";

const Entry = ({ entry }) => {
    const translator = useTranslator();
    return (
        <div className="flex flex-grow basis-[50%] min-w-min max-w-[400px] flex-col items-center util-gap-sm">
            <Image image={entry.picture} className="w-full object-cover aspect-[3/2]"/>
            <div className="comp-text-block">{translator(entry.title)}</div>
            {
                entry.attributes && Object.entries(entry.attributes).map(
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