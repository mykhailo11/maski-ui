import TitlePanel from "../../../components/layout/TitlePanel";
import placeholder from "../../../assets/img-placeholder.svg";
import Button from "../../../components/buttons/Button";
import { Link } from "react-router-dom";
import ImageSlider from "../../../components/layout/ImageSlider";
import Schedule, { scheduleScale } from "../../../components/semantic/Schedule";
import useDataFetch from "../../../hooks/useDataFetch";
import { api } from "../../../service/Service";
import { filesMapping } from "../../../util/Mappings";
import useIteratorFetch from "../../../hooks/useIteratorFetch";
import * as motion from "motion/react-client";
import Header, { headerType } from "../../../components/typography/Header";

const Announcement = () => {
    
    const data = useDataFetch(api.afiches.identifiers);
    const afiche = useIteratorFetch(
        data,
        api.afiches.endpoint,
        data => ({
            pictures: filesMapping([...data.show.poster, ...data.show.previews], placeholder),
            title: data.show.title,
            date: new Date(data.schedule),
            time: data.time,
            price: data.price,
            link: data.checkoutLink
        }) 
    );


    return (
        <TitlePanel title="announcements" titleClassName="text-[var(--clr-red)]" containerClassName="comp-announcement mt-[-60px]" className="flex flex-col util-gap">
            <motion.div animate={{ opacity: afiche.loaded ? 1 : 0 }} initial={{ opacity: afiche.loaded ? 1 : 0 }} className="util-switch util-gap justify-evenly items-center">
                <ImageSlider pictures={afiche.item?.pictures ?? [placeholder]} full={false} wrapperClassName="w-auto lg:w-[40vw] " />
                <div className="flex flex-col util-gap-sm">
                    <a href={afiche.item?.link}><Header type={headerType.header} label={afiche.item?.title} className="text-black text-center w-full hover:text-[var(--clr-yellow-darken)]" /></a>
                    <Schedule date={afiche.item?.date} time={afiche.item?.time} price={afiche.item?.price} scale={scheduleScale.large} />
                </div>
            </motion.div>
            <Link className="self-center" to="/poster"><Button label="afiche-tickets" /></Link>
        </TitlePanel>
    )
};

export default Announcement;