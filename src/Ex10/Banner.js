import banner1 from "./banner1.jpg";

export default function Banner() {
    return (
        <div id="pizzaCarousel" className="carousel slide" data-bs-ride="carousel">

            <div className="carousel-inner">
                <div className="carousel-item active">
                    <img src={banner1} className="d-block w-100" alt="banner1" />
                </div>
                <div className="carousel-caption top-50 translate-middle-y">
                    <div className="banner-content">
                        <h2>Neapolitan Pizza</h2>
                        <p>Authentic Italian taste in every bite</p>
                    </div>
                </div>
            </div>

            <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#pizzaCarousel"
                data-bs-slide="prev"
            >
                <span className="carousel-control-prev-icon"></span>
            </button>

            {/* Nút Next */}
            <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#pizzaCarousel"
                data-bs-slide="next"
            >
                <span className="carousel-control-next-icon"></span>
            </button>
        </div>
    )
}