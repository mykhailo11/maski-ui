import Loading from "../../components/layout/Loading";
import TitlePanel from "../../components/layout/TitlePanel";
import useDataFetch from "../../hooks/useDataFetch";
import { api } from "../../service/Service";
import Header, { headerType } from "../../components/typography/Header";
import Image from "../../components/image/Image";

const Partners = () => {
    const data = useDataFetch(api.partners.endpoint, api.partners.mapping);
    return (
        <TitlePanel titleClassName="text-[var(--clr-red)]" title="partners" className="flex flex-wrap justify-center util-gap" containerClassName="min-h-screen comp-partners">
            <Loading loaded={data.loaded}>
                {
                    data.collection.map(
                        item => (
                            <div className="flex flex-col items-center util-gap-sm w-[calc(20%-2.5rem)] min-w-[200px]" key={item.id}>
                                <Image image={item.images?.[0]} className="aspect-[3/2] w-full object-cover" />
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