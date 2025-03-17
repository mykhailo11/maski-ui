import Actors from "./actors/Actors";
import Announcement from "./announcement/Announcement";
import Shows from "./shows/Shows";
import Welcome from "./welcome/Welcome";

const Home = () => {
    return (
        <div className="divide-y">
            <Welcome/>
            <Announcement/>
            <Shows/>
            <Actors/>
        </div>
    );
}

export default Home;