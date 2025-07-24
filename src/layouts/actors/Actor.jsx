import Profile from "../../components/image/Profile";
import { useState } from "react";
import ExpandCard2 from "../../components/layout/ExpandCard2";
import Header, { headerType } from "../../components/typography/Header";
import ImageSlider from "../../components/layout/ImageSlider";
import Button, { buttonType } from "../../components/buttons/Button";

const Preview = ({actor}) => (<ImageSlider pictures={actor.previews} />);

const Actions = ({ collapsed, setCollapsed }) => {
    return (
        <>
            <Button className="text-nowrap" type={buttonType.yellow} label={collapsed ? "see-more" : "collapse"} onClick={() => setCollapsed(!collapsed)} />
        </>
    )
};

const LongContent = ({ actor, collapsed, setCollapsed }) => {
    return (
        <div className="flex justify-between flex-col h-full">
            <p className="util-spacing-t-sm">{actor.longDescription}</p>
            <div className="grid grid-cols-1 util-gap-sm util-spacing-t-sm">
                <Actions collapsed={collapsed} setCollapsed={setCollapsed}/>
            </div>
        </div>
    );
};

const References = ({ actor }) => {
    return (
        <div className="util-spacing-t-sm flex items-center util-gap-sm flex-col">
            <Header className="text-center text-[var(--clr-yellow)]" label="shows" type={headerType.subheader} />
            <div className="flex flex-wrap justify-center util-gap-sm">
                {
                    actor.shows.map(
                        (item, index) => <Profile
                            key={index}
                            textClassName="text-white text-nowrap"
                            pictureClassName="w-20 comp-white-brd"
                            title={item.title}
                            link={`/shows#show${item.id}`}
                            picture={item.picture}
                            round={false}
                        />
                    )
                }
            </div>
        </div>
    );
};

const Actor = ({ actor }) => {
    const [collapsed, setCollapsed] = useState(true);
    return (
        <ExpandCard2
            id={`actor${actor.id}`}
            collapsed={collapsed}
            containerClassName={`w-full max-w-[1000px] text-white comp-card comp-card-actor`}
            contentClassName="util-spacing-x-sm"
            title={<Header className={`text-white md:pt-0 util-spacing-t-sm`} label={actor.fullName} type={headerType.header} />}
            shortContent={<p className="util-spacing-t-sm">{actor.description}</p>}
            longContent={<LongContent actor={actor} collapsed={collapsed} setCollapsed={setCollapsed} />}
            references={<References actor={actor} />}
            preview={<Preview actor={actor} />}>
            {collapsed && (
                <div className="flex flex-col items-stretch justify-center util-gap-sm md:pt-0 util-spacing-t-sm">
                    <Actions collapsed={collapsed} setCollapsed={setCollapsed} />
                </div>
            )}
        </ExpandCard2>
    )
    // return (
    //     <InfoCard data={{
    //         title: actor.fullName,
    //         short: actor.description,
    //         expand: actor.longDescription,
    //         pictures: [actor.picture, actor.picture],
    //         extension: null,
    //         references: {
    //             items: actor.shows,
    //             label: "shows",
    //             mapper: (item, index) => <Profile
    //                 key={index}
    //                 textClassName="text-nowrap"
    //                 pictureClassName="w-20"
    //                 picture={item.picture}
    //                 title={item.title}
    //                 round={false}
    //             />
    //         }
    //     }} />
    // )
};

export default Actor;