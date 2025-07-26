const Image = ({ image, className, style }) => {
    return (
        <img src={image} key={image} className={`block ${className}`} style={style} alt="picture"/>
    );
};

export default Image;