import useTranslator from "../../hooks/useTranslator";
import properties from "../../config/properties.json";

export const scheduleScale = {
    small: {
        gap: "util-gap-tiny",
        date: "text-xl w-10 pt-3 lg:text-3xl aspect-square lg:w-16 lg:pt-5",
        caption: "text-xl lg:text-2xl",
        smallCaption: "text-lg lg:text-xl"
    },
    large: {
        gap: "util-gap-sm",
        date: "text-6xl aspect-square w-28 pt-8",
        caption: "text-4xl",
        smallCaption: "text-4xl"
    }
}

const Schedule = (
    { 
        className,
        date,
        time,
        price,
        scale = scheduleScale.small,
    }
) => {
    const translator = useTranslator();
    return (
        <div className={`w-fit flex-wrap flex justify-center util-gap-sm ${className}`}>
            <div className="items-center flex-grow basis-[fit] flex flex-col util-gap-tiny">
                <div style={{ backgroundImage: `url('${properties.path.images}/calendar-2.svg')` }} className={`${scale?.date} text-center font-bold bg-contain bg-center bg-no-repeat flex justify-center items-center`}>
                    <div>{date?.getDate()}</div>
                </div>
                <div className={`${scale?.caption} text-nowrap font-bold text-center uppercase`}>
                    {translator(`date.month.${date?.getMonth()}`)}
                </div>
            </div>
            <div className={`flex flex-col justify-center ${scale?.gap}`}>
                <div className={`flex items-center ${scale?.gap}`}>
                    <img src={`${properties.path.images}/perfomance-time.png`} width="35" height="35" />
                    <div className={`${scale?.caption} font-bold text-nowrap`}>{time ?? date?.toTimeString().split(" ")[0]}</div>
                </div>
                <div className={`flex items-center ${scale?.gap}`}>
                    <img src={`${properties.path.images}/perfomance-price.png`} width="35" height="35" />
                    <div className={`${scale?.smallCaption} text-nowrap font-bold`}>{price}</div>
                </div>
            </div>
        </div>
    );
};

export default Schedule;