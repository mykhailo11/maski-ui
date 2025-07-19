import { useState } from "react";
import Button from "../../components/buttons/Button";
import Input from "../../components/input/Input";
import TitlePanel from "../../components/layout/TitlePanel";
import Header, { headerType } from "../../components/typography/Header";
import Entry from "./Entry";
import properties from "../../config/properties.json";
import ReCAPTCHA from "react-google-recaptcha";

const Reviews = () => {
    // for testing purposes
    const [reviews, setReviews] = useState(
        [
            {
                id: 0,
                fullName: "name name",
                comment: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nihil excepturi recusandae delectus officia a tempora?"
            },
            {
                id: 0,
                fullName: "name name",
                comment: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nihil excepturi recusandae delectus officia a tempora?"
            },
            {
                id: 0,
                fullName: "name name",
                comment: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nihil excepturi recusandae delectus officia a tempora?"
            },
            {
                id: 0,
                fullName: "name name",
                comment: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nihil excepturi recusandae delectus officia a tempora?"
            },
            {
                id: 0,
                fullName: "name name",
                comment: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nihil excepturi recusandae delectus officia a tempora?"
            }
        ]
    );
    return (
        <TitlePanel title="reviews" className="flex flex-row flex-wrap util-gap items-start justify-center" containerClassName="comp-reviews">
            <script src="https://www.google.com/recaptcha/api.js" async defer></script>
            <div style={{ backgroundImage: `url('${properties.path.images}/logo.png')` }} className="bg-contain bg-no-repeat bg-center w-full flex justify-center util-spacing-b">
                <div className="w-full max-w-[500px] comp-card comp-review-form flex-col items-center util-gap-sm">
                    <Header label="review" type={headerType.header} className="text-center col-span-2 w-full" />
                    <Input className="col-span-2" type="text" name="fullName" value="" placeholder="full-name" />
                    <Input className="col-span-2" type="text" name="fullName" value="" placeholder="email" />
                    <Input className="col-span-2" type="textarea" name="fullName" value="" placeholder="comment" />
                    <ReCAPTCHA
                        sitekey={properties.captcha.siteKey}
                        onChange={(value => console.log(value))}
                    />
                    <Button label="submit" className="w-min" />
                </div>
            </div>
            {reviews.map((item, index) => <Entry key={index} review={item} />)}
        </TitlePanel>
    )
};

export default Reviews;