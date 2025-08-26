import Loading from "../../components/layout/Loading";
import TitlePanel from "../../components/layout/TitlePanel";
import useDataFetch from "../../hooks/useDataFetch";
import { api } from "../../service/Service";
import placeholder from "../../assets/img-placeholder.svg";
import Header, { headerType } from "../../components/typography/Header";
import Image from "../../components/image/Image";

// const data = {
//     loaded: true,
//     collection: [
//         {
//             id: 0,
//             title: "Partner 1",
//             image: placeholder
//         },
//         {
//             id: 1,
//             title: "Partner 2",
//             image: placeholder,
//             link: "www.google.com"
//         },
//         {
//             id: 2,
//             title: "Partner 3",
//             image: placeholder
//         },
//         {
//             id: 3,
//             title: "Partner 4",
//             image: placeholder,
//             link: "www.google.com"
//         },
//         {
//             id: 4,
//             title: "Partner 4",
//             image: placeholder,
//             link: "www.google.com"
//         }
//     ]
// };

const Partners = () => {
    const data = useDataFetch(api.partners.endpoint, api.partners.mapping);
    return (
        <TitlePanel titleClassName="text-[var(--clr-red)]" title="partners" className="flex flex-wrap justify-center util-gap" containerClassName="comp-partners">
            <Loading loaded={data.loaded}>
                {
                    data.collection.map(
                        item => (
                            <div className="flex flex-col items-center util-gap-sm w-[calc(20%-2.5rem)] min-w-[200px]" key={item.id}>
                                <Image image={item.image} className="aspect-[3/2] w-full object-cover" />
                                <a className={item.link ? 'util-highlight' : ''} href={item.link}><Header className="text-center" type={headerType.subheader} label={item.title}/></a>
                            </div>
                        )
                    )
                }
            </Loading>
        </TitlePanel>
    );
};

export default Partners;