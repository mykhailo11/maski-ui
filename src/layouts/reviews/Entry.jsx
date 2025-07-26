import useTranslator from "../../hooks/useTranslator";

const Entry = ({ review }) => {
    const translator = useTranslator();
    return (
        <div id={`review${review.id}`} className="overflow-hidden comp-review p-0 comp-card flex-col w-[30%] min-w-[300px] flex-grow lg:max-w-[600px]">
            <p className="w-full rounded-xl border-b border-[rgba(26,26,26,0.3)] util-spacing-sm bg-[var(--clr-yellow)]">{review.fullName}, {review.city}</p>
            <div className="util-spacing-sm">{review.comment}</div>
            {
                review.adminComment && <div className="util-spacing-sm bg-gray-200"><span className="font-bold">{translator("admin.response")}: </span>{review.adminComment}</div>
            }
        </div>
    )
};

export default Entry;