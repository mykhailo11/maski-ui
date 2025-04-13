import Header, { headerType } from "../../components/typography/Header";

const Entry = ({ review }) => {
    return (
        <div className="comp-card min-h-40 flex-col util-gap-sm w-[30%] min-w-[300px] max-w-[600px]">
            <Header label={review.fullName} type={headerType.subheader}/>
            <p className="text-slate-500">{review.comment}</p>
        </div>
    )
};

export default Entry;