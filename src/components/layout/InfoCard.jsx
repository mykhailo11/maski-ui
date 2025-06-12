import { useCallback, useState } from "react";
import useDissolve from "../animation/useDissolve";
import ExpandCard from "./ExpandCard";
import Header, { headerType } from "../typography/Header";
import Dissolve from "../animation/Dissolve";


const InfoCard = ({ data, containerClassName, titleClassName, sliderClassName }) => {
    const [collapsed, setCollapsed] = useState(true);
    const contentProvider = useCallback(
        () => collapsed ? data.short : data.expand,
        [collapsed, data]
    );
    const dissolveController = useDissolve(contentProvider);
    const collapseHanlder = useCallback(
        (collapse) => {
            dissolveController.setContent();
            setCollapsed(collapse);
        },
        []
    );
    return (
        <ExpandCard sliderClassName={sliderClassName} containerClassName={containerClassName} pictures={data.pictures}
            extension={data.extension}
            references={{
                label: data.references.label,
                items: data.references.items.map((item, index) => data.references.mapper(item, index))
            }}
            handler={collapseHanlder}>
            <Header className={titleClassName} label={data.title} type={headerType.header} />
            <Dissolve controller={dissolveController} />
        </ExpandCard>
    ); 
};

export default InfoCard;