import { useCallback, useState } from "react";
import useDissolve from "../animation/useDissolve";
import ExpandCard from "./ExpandCard";
import Header, { headerType } from "../typography/Header";
import Dissolve from "../animation/Dissolve";


const InfoCard = ({ data }) => {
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
        <ExpandCard pictures={data.pictures}
            extension={data.extension}
            references={{
                label: data.references.label,
                items: data.references.items.map((item, index) => data.references.mapper(item, index))
            }}
            handler={collapseHanlder}>
            <Header label={data.title} type={headerType.subheader} />
            <Dissolve controller={dissolveController} />
        </ExpandCard>
    ); 
};

export default InfoCard;