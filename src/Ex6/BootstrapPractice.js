
import { Card, Button } from "react-bootstrap"

export default function BootstrapPractice() {
    return (
        <div>
            {/* // navbar */}
            <nav className="navbar navbar-expand-lg navbar-dark " style={{ backgroundColor: 'lightgray', height: "80px" }}>
                <div className="container-fluid">
                    <div className="ms-auto">
                        <h2>Navbar</h2>
                    </div>

                    <div className="d-flex container gap-3 px-1" style={{}}>
                        <p>Home</p>
                        <p>Link</p>
                        <p>Dropdown</p>
                    </div>

                    <div className="ms-5 px-5">
                        <input type="text" placeholder="Search" height="50px" />
                        <button className="mx-2">Search</button>
                    </div>
                </div>
            </nav>

            {/* //carousel */}
            <div id="practice" className="carousel slide" data-bs-ride="carousel">

                {/* Indicators */}
                <div className="carousel-indicators">

                    <button
                        type="button"
                        data-bs-target="#practice"
                        data-bs-slide-to="0"
                        className="active"
                        aria-current="true"
                        aria-label="Slide 1"
                    ></button>

                    <button
                        type="button"
                        data-bs-target="#practice"
                        data-bs-slide-to="1"
                        aria-label="Slide 2"
                    ></button>

                    <button
                        type="button"
                        data-bs-target="#practice"
                        data-bs-slide-to="2"
                        aria-label="Slide 3"
                    ></button>

                </div>

                {/* Các slide */}
                <div className="carousel-inner">

                    <div className="carousel-item active">
                        <img
                            src="https://cdn-media.sforum.vn/storage/app/media/anh-dep-82.jpg"
                            className="d-block w-100"
                            style={{ height: "400px" }}
                            alt="banner1"
                        />
                        <div className="carousel-caption top-50 translate-middle-y">
                            <h2>1920x1080</h2>
                        </div>
                    </div>

                    <div className="carousel-item">
                        <img
                            src="https://cdn-media.sforum.vn/storage/app/media/anh-dep-83.jpg"
                            className="d-block w-100"
                            style={{ height: "400px" }}
                            alt="banner2"
                        />
                        <div className="carousel-caption top-50 translate-middle-y">
                            <h2>1920x1080</h2>
                        </div>
                    </div>

                    <div className="carousel-item">
                        <img
                            src="https://cdn-media.sforum.vn/storage/app/media/anh-dep-82.jpg"
                            className="d-block w-100"
                            style={{ height: "400px" }}
                            alt="banner3"
                        />
                        <div className="carousel-caption top-50 translate-middle-y">
                            <h2>1920x1080</h2>
                        </div>
                    </div>

                </div>

                {/* Previous */}
                <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#practice"
                    data-bs-slide="prev"
                >
                    <span className="carousel-control-prev-icon"></span>
                </button>

                {/* Next */}
                <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#practice"
                    data-bs-slide="next"
                >
                    <span className="carousel-control-next-icon"></span>
                </button>

            </div>


            {/* products */}
            <div className="mx-5 mt-5 justify-content-center">

                <h3>NEW PRODUCT</h3>
                <p>List product description</p>

                <div className="row justify-content-center g-1">

                    {/* Product 1 */}
                    <div className="col-md-3">
                        <Card style={{ width:"280px" }}>

                            <Card.Img
                                src="https://via.placeholder.com/280x280"
                                style={{ height: "280px" }}
                            />

                            <Card.Body className="p-2">

                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <div>Product</div>
                                        <small className="text-decoration-line-through">
                                            60,000 vnd
                                        </small>
                                    </div>

                                    <span className="text-warning">
                                        50,000 vnd
                                    </span>
                                </div>

                                <div className="mt-1">
                                    <button className="btn btn-primary btn-sm">
                                        🛒
                                    </button>

                                    <button className="btn btn-outline-secondary btn-sm ms-1">
                                        Xem chi tiết
                                    </button>
                                </div>

                            </Card.Body>

                        </Card>
                    </div>


                    {/* Product 2 */}
                    <div className="col-md-3">
                        <Card style={{ width:"280px" }}>

                            <Card.Img
                                src="https://via.placeholder.com/280x280"
                                style={{ height: "280px" }}
                            />

                            <Card.Body className="p-2">

                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <div>Product</div>
                                        <small className="text-decoration-line-through">
                                            60,000 vnd
                                        </small>
                                    </div>

                                    <span className="text-warning">
                                        50,000 vnd
                                    </span>
                                </div>

                                <div className="mt-1">
                                    <button className="btn btn-primary btn-sm">
                                        🛒
                                    </button>

                                    <button className="btn btn-outline-secondary btn-sm ms-1">
                                        Xem chi tiết
                                    </button>
                                </div>

                            </Card.Body>

                        </Card>
                    </div>


                    {/* Product 3 */}
                    <div className="col-md-3">
                        <Card style={{ width:"280px" }}>

                            <Card.Img
                                src="https://via.placeholder.com/280x280"
                                style={{ height: "280px" }}
                            />

                            <Card.Body className="p-2">

                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <div>Product</div>
                                        <small className="text-decoration-line-through">
                                            60,000 vnd
                                        </small>
                                    </div>

                                    <span className="text-warning">
                                        50,000 vnd
                                    </span>
                                </div>

                                <div className="mt-1">
                                    <button className="btn btn-primary btn-sm">
                                        🛒
                                    </button>

                                    <button className="btn btn-outline-secondary btn-sm ms-1">
                                        Xem chi tiết
                                    </button>
                                </div>

                            </Card.Body>

                        </Card>
                    </div>


                    {/* Product 4 */}
                    <div className="col-md-3">
                        <Card className="position-relative" style={{ width:"280px" }}>

                            {/* Sale */}
                            <span className="position-absolute top-0 end-0 bg-warning text-white px-2">
                                Sale
                            </span>

                            <Card.Img
                                src="https://via.placeholder.com/280x280"
                                style={{ height: "280px" }}
                            />

                            <Card.Body className="p-2">

                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <div>Product</div>
                                        <small className="text-decoration-line-through">
                                            60,000 vnd
                                        </small>
                                    </div>

                                    <span className="text-warning">
                                        50,000 vnd
                                    </span>
                                </div>

                                <div className="mt-1">
                                    <button className="btn btn-primary btn-sm">
                                        🛒
                                    </button>

                                    <button className="btn btn-outline-secondary btn-sm ms-1">
                                        Xem chi tiết
                                    </button>
                                </div>

                            </Card.Body>

                        </Card>
                    </div>

                </div>
            </div>
        </div>
    )
}