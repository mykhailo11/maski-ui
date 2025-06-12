import Header, { headerType } from "../../components/typography/Header";

const Entry = ({ review }) => {
    return (
        <div className="overflow-hidden comp-review p-0 comp-card flex-col w-[30%] min-w-[300px] flex-grow lg:max-w-[600px]">
            <p className="w-full rounded-xl border-b border-[rgba(26,26,26,0.3)] util-spacing-sm bg-[var(--clr-yellow)]">{review.fullName}</p>
            <div className="util-spacing-sm">{review.comment}</div>
        </div>
    )
};

export default Entry;