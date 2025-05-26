import useTranslator from "../../hooks/useTranslator";

export const scheduleScale = {
    small: {
        gap: "util-gap-tiny",
        date: "text-4xl p-4 pt-10",
        caption: "text-2xl",
        smallCaption: "text-xl"
    },
    large: {
        gap: "util-gap-sm",
        date: "text-8xl p-8 pt-20",
        caption: "text-6xl",
        smallCaption: "text-4xl"
    }
}

const Schedule = (
    { 
        className,
        date,
        price,
        scale = scheduleScale.small,
    }
) => {
    const translator = useTranslator();
    return (
        <div className={`w-fit flex justify-center util-gap-sm ${className}`}>
            <div className="items-center flex-grow basis-[fit] flex flex-col util-gap-tiny">
                <div className={`${scale?.date} aspect-square text-center font-bold bg-[url('/calendar.png')] bg-contain bg-center bg-no-repeat`}>
                    <div>{date?.getDate()}</div>
                </div>
                <div className={`${scale?.caption} text-nowrap font-bold text-center uppercase`}>
                    {translator(`date.month.${date?.getMonth()}`)}
                </div>
            </div>
            <div className={`flex flex-col justify-center ${scale?.gap}`}>
                <div className={`flex items-center ${scale?.gap}`}>
                    <img src="/perfomance-time.png" width="35" height="35" />
                    <div className={`${scale?.caption} font-bold text-nowrap`}>{date?.toLocaleTimeString()}</div>
                </div>
                <div className={`flex items-center ${scale?.gap}`}>
                    <img src="/perfomance-price.png" width="35" height="35" />
                    <div className={`${scale?.smallCaption} text-nowrap font-bold`}>{price}</div>
                </div>
            </div>
        </div>
    );
};

export default Schedule;