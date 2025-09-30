import { useCallback, useState } from "react";
import Button, { buttonType } from "../../components/buttons/Button";
import Profile from "../../components/image/Profile";
import ExpandCard2 from "../../components/layout/ExpandCard2";
import ImageSlider from "../../components/layout/ImageSlider";
import Schedule from "../../components/semantic/Schedule";
import Header, { headerType } from "../../components/typography/Header";

const Extension = ({ show, extended }) => {
    return (
        <>
            {extended ?
                <Schedule className="util-spacing-t-sm" date={show.date} time={show.time} price={show.price} /> :
                <p className="util-spacing-t-sm">{show.description}</p>
            }
        </>
    );
};

const Preview = ({show, sliderClassName, extended}) => (<ImageSlider pictures={extended ? show.previews : show.previews.slice(1)} wrapperClassName={`${sliderClassName}`} />);

const References = ({ show }) => {
    return (
        <>
            {show.actors?.length > 0 && <div className="util-spacing-t-sm flex items-center util-gap-sm flex-col">
                <Header label="actors" type={headerType.subheader} />
                <div className="flex flex-wrap justify-center util-gap-sm">
                    {
                        show.actors.map(
                            (item, index) => <Profile
                                key={index}
                                textClassName="text-nowrap text-sm"
                                pictureClassName="w-20 aspect-square comp-yellow-brd"
                                picture={item.picture}
                                link={`/actors#actor${item.id}`}
                            />
                        )
                    }
                </div>
            </div>}
        </>
    );
};

const Actions = ({ collapsed, setCollapsed, show }) => {
    const collapse = useCallback(
        () => setCollapsed(!collapsed),
        [collapsed]
    );
    return (
        <>
            <Button className="text-nowrap" label="buy-tickets" link={show?.link} />
            <Button className="text-nowrap" type={buttonType.yellow} label={collapsed ? "see-more" : "collapse"} onClick={collapse} />
        </>
    )
};

const LongContent = ({ show, collapsed, setCollapsed }) => {
    return (
        <div className="flex justify-between flex-col h-full">
            <p className="util-spacing-t-sm">{show.longDescription}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 util-gap-sm util-spacing-t-sm">
                <Actions show={show} collapsed={collapsed} setCollapsed={setCollapsed}/>
            </div>
        </div>
    );
};

const Show = ({ show, extended, itemClassName, titleClassName, sliderClassName }) => {
    const [collapsed, setCollapsed] = useState(true);
    return (
        <ExpandCard2
            id={`show${show.id}`}
            collapsed={collapsed}
            containerClassName={`w-full max-w-[1200px] comp-card comp-card-show ${itemClassName}`}
            contentClassName="util-spacing-x-sm"
            title={<Header className={`${titleClassName} md:pt-0 util-spacing-t-sm`} label={show.title} type={headerType.header} />}
            shortContent={<Extension show={show} extended={extended} />}
            longContent={<LongContent show={show} collapsed={collapsed} setCollapsed={setCollapsed} />}
            references={<References show={show} />}
            preview={<Preview extended={extended} show={show} sliderClassName={sliderClassName} />}>
            {collapsed && (
                <div className="flex flex-col items-stretch justify-center util-gap-sm md:pt-0 util-spacing-t-sm">
                    <Actions show={show} collapsed={collapsed} setCollapsed={setCollapsed} />
                </div>
            )}
        </ExpandCard2>
    )
};

export default Show;