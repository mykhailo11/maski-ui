import Profile from "../../components/image/Profile";
import InfoCard from "../../components/layout/InfoCard";
import Schedule from "../../components/semantic/Schedule";

const Extension = ({ show }) => {
    return (
        <div className="flex flex-col util-gap-sm">
            <div>{show.date.toDateString()}</div>
            <div>{show.price}</div>
        </div>
    );
};

const Show = ({ show, extended }) => {
    return (
        <InfoCard data={{
            title: show.title,
            short: show.description,
            expand: show.longDescription,
            pictures: [show.logo, show.logo],
            extension: extended ? <Schedule date={show.date} price={show.price} /> : null,
            references: {
                items: show.actors,
                label: "actors",
                mapper: (item, index) => <Profile
                    key={index}
                    textClassName="text-nowrap"
                    pictureClassName="w-20"
                    picture={item.picture}
                    title={item.fullName}
                />
            }
        }} />
    )
};

export default Show;