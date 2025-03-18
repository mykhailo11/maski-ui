import Image from "../../../components/image/Image";

const Actor = ({ actor }) => {
    return (
        <div className="basis-auto flex flex-col items-center util-gap-sm">
            <Image image={actor.picture} className="w-40 rounded-full" />
            <div>{actor.fullName}</div>
        </div>
    )
};

export default Actor;