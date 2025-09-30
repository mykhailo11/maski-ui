const Entry = ({ entry }) => {
    return (
        <div className="aspect-[3/2] flex flex-grow basis-[30%] min-w-min max-w-[300px] flex-col items-stretch justify-stretch">
            <iframe src={entry} className="w-full aspect-[3/2]"></iframe>
        </div>
    )
};

export default Entry;