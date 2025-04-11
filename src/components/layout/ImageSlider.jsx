import Image from "../image/Image";
import Slider from "./Slider";

const ImageSlider = (properties) => {
    return (
        <Slider {...properties} 
            items={properties.pictures.map((item, index) => <Image key={index} image={item} className="h-full object-cover aspect-[3/2]" />)} />
    )
};

export default ImageSlider;