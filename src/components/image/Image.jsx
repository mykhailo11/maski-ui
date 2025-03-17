const Image = ({ image, className, style }) => {
    return (
        <img src={image} className={`block ${className}`} style={style}/>
    );
};

export default Image;