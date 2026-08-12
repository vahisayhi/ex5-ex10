import Title from "./Title";
import Description from "./Description";
import Image from "./Image";
export default function SimpleCard({ item }) {
    return (
        <div className="simple-card">

            <div className="simple-card-image">
                <Image imageUrl={item.imageUrl} />
            </div>

            <div className="simple-card-content">
                <Title title={item.title} />
                <Description description={item.description} />
            </div>

        </div>
    );

}