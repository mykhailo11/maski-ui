import ExpandCard from "../../components/layout/ExpandCard";
import Profile from "../../components/image/Profile";
import { useCallback, useState } from "react";
import Header, { headerType } from "../../components/typography/Header";
import Dissolve from "../../components/animation/Dissolve";
import useDissolve from "../../components/animation/useDissolve";

const Extension = ({ show }) => {
    return (
        <div className="flex flex-col util-gap-sm">
            <div className="text-nowrap">{show.date.toDateString()}</div>
            <div>{show.price}</div>
        </div>
    );
};

const Show = ({ show, extended }) => {
    const [collapsed, setCollapsed] = useState(true);
    const contentProvider = useCallback(
        () => collapsed ? show.description : show.longDescription,
        [collapsed, show]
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
        <ExpandCard pictures={[show.logo, show.logo]}
            extension={
                extended ?
                <Extension show={show} /> :
                null
            }
            references={{
                label: "actors",
                items: show.actors.map(
                    (item, index) => <Profile
                        key={index}
                        textClassName="text-nowrap"
                        pictureClassName="w-20"
                        picture={item.picture}
                        title={item.fullName} />
                )
            }}
            handler={collapseHanlder}>
            <Header label={show.title} type={headerType.subheader} />
            <Dissolve controller={dissolveController} />
        </ExpandCard>
    ); 
};

export default Show;