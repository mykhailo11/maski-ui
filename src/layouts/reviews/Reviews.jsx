import Button from "../../components/buttons/Button";
import Input from "../../components/input/Input";
import TitlePanel from "../../components/layout/TitlePanel";
import Header, { headerType } from "../../components/typography/Header";
import Entry from "./Entry";
import properties from "../../config/properties.json";
import ReCAPTCHA from "react-google-recaptcha";
import useDataFetch from "../../hooks/useDataFetch";
import { api, submitForm } from "../../service/Service";
import useScrollDeferred from "../../hooks/useScrollDeferred";
import Loading from "../../components/layout/Loading";
import useTranslator from "../../hooks/useTranslator";
import { useState } from "react";

const Reviews = () => {
    const [submitDisabled, setSubmitDisabled] = useState(true);
    const translator = useTranslator();
    const data = useDataFetch(api.reviews.endpoint, api.reviews.mapping);
    useScrollDeferred(data.loaded, [data.collection]);
    return (
        <TitlePanel title="reviews" className="flex flex-row flex-wrap util-gap items-start justify-center" containerClassName="comp-reviews">
            <script src="https://www.google.com/recaptcha/api.js" async defer></script>
            <div style={{ backgroundImage: `url('${properties.path.images}/logo.png')` }} className="bg-contain bg-no-repeat bg-center w-full flex justify-center util-spacing-b">
                <form enctype='multipart/form-data'
                    action={api.reviews.review} method="post"
                    className="w-full max-w-[500px] comp-card comp-review-form flex-col items-center util-gap-sm" 
                    onSubmit={submitForm}>
                    <Header label="review" type={headerType.header} className="text-center col-span-2 w-full" />
                    <Input required={true} className="col-span-2" type="text" name="name" value="" placeholder={translator("full-name")} />
                    <Input required={true} className="col-span-2" type="text" name="city" value="" placeholder={translator("city")} />
                    <Input required={true} className="col-span-2" type="textarea" name="review" value="" placeholder={translator("review")} />

                    <ReCAPTCHA
                        sitekey={properties.captcha.siteKey}
                        onChange={() => setSubmitDisabled(false)}
                    />
                    <Button disabled={submitDisabled} label="submit" className="w-min" />
                </form>
            </div>
            <Loading loaded={data.loaded}>
                {data.collection.map((item, index) => <Entry key={index} review={item} />)}
            </Loading>
        </TitlePanel>
    )
};

export default Reviews;