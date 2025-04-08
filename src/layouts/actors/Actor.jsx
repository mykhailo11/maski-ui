import InfoCard from "../../components/layout/InfoCard";
import Profile from "../../components/image/Profile";

const Actor = ({ actor }) => {
    return (
        <InfoCard data={{
            title: actor.fullName,
            short: actor.description,
            expand: actor.longDescription,
            pictures: [actor.picture, actor.picture],
            extension: null,
            references: {
                items: actor.shows,
                label: "shows",
                mapper: (item, index) => <Profile
                    key={index}
                    textClassName="text-nowrap"
                    pictureClassName="w-20"
                    picture={item.picture}
                    title={item.title}
                    round={false}
                />
            }
        }} />
    )
};

export default Actor;