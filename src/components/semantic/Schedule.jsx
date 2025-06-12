import useTranslator from "../../hooks/useTranslator";

export const scheduleScale = {
    small: {
        gap: "util-gap-tiny",
        date: "text-2xl w-10 pt-3 lg:text-4xl aspect-square lg:w-16 lg:pt-4",
        caption: "text-xl lg:text-2xl",
        smallCaption: "text-lg lg:text-xl"
    },
    large: {
        gap: "util-gap-sm",
        date: "text-8xl aspect-square w-40 pt-10",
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
        <div className={`w-fit flex-wrap flex justify-center util-gap-sm ${className}`}>
            <div className="items-center flex-grow basis-[fit] flex flex-col util-gap-tiny">
                <div className={`${scale?.date} text-center font-bold bg-[url('/calendar.png')] bg-contain bg-center bg-no-repeat flex justify-center items-center`}>
                    <div>{date?.getDate()}</div>
                </div>
                <div className={`${scale?.caption} text-nowrap font-bold text-center uppercase`}>
                    {translator(`date.month.${date?.getMonth()}`)}
                </div>
            </div>
            <div className={`flex flex-col justify-center ${scale?.gap}`}>
                <div className={`flex items-center ${scale?.gap}`}>
                    <img src="/perfomance-time.png" width="35" height="35" />
                    <div className={`${scale?.caption} font-bold text-nowrap`}>{date?.toLocaleTimeString().split(" ")[0]}</div>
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