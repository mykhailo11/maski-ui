import TitlePanel from "../../../components/layout/TitlePanel";
import Entry from "./Entry";
import useContentFetch from "../../../hooks/useContentFetch";
import Loading from "../../../components/layout/Loading";

const Videography = () => {
    const videography = useContentFetch("videography");
    console.log(videography);
    return (
        <TitlePanel title="videography" titleClassName="text-[var(--clr-red)]" className="flex justify-center flex-wrap util-gap">
            <Loading loaded={videography.loaded}>
                {
                    videography.content?.split(/\r*\n/)
                        .filter(item => item !== null && item?.length)
                        .map(
                            item => <Entry entry={`https://www.youtube.com/embed${/(\/[^\/]+)$/.exec(item)}`} />
                        )
                }
            </Loading>
        </TitlePanel>
    );
};

export default Videography;