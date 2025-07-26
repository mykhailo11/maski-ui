import { useEffect, useState } from "react";
import Image from "../image/Image";
import Slider from "./Slider";

const ImageSlider = (properties) => {
    return (
        <div className="overflow-hidden rounded-2xl">
            <Slider {...properties}
                items={
                    properties.pictures
                        .map((item, index) => <Image key={index} image={item} className="h-full w-full object-cover aspect-[3/2]" animateLoad={true} />)
                } />
        </div>
    )
};

export default ImageSlider;