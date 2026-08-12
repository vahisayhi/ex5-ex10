import { Card } from "react-bootstrap"

export default function Car() {
    return (
        <div>
            <h4>Cards Columns</h4>

            <div className="row g-2">

                {/* Card 1 */}
                <div className="col-md-4">
                    <Card className="bg-primary p-2">

                        <Card.Img
                            variant="top"
                            src="https://static.automotor.vn/w827/images/upload/2021/06/16/lambo.jpeg"
                            className="bg-white"
                            style={{
                                height: "400px",
                                objectFit: "cover"
                            }}
                        />

                        <Card.Body className="text-center p-1">
                            <Card.Text>
                                Some text inside the first card
                            </Card.Text>
                        </Card.Body>

                    </Card>
                </div>


                {/* Card 2 */}
                <div className="col-md-4">
                    <Card className="bg-warning p-2">

                        <Card.Img
                            variant="top"
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPS2Q2yHjKfD9ynhy43r-OPHjmub4HE60ayqNWRZkjEg&s=10"
                            className="bg-white"
                            style={{
                                height: "400px",
                                objectFit: "cover"
                            }}
                        />

                        <Card.Body className="text-center p-1">
                            <Card.Text>
                                Some text inside the first card
                            </Card.Text>
                        </Card.Body>

                    </Card>
                </div>


                {/* Card 3 */}
                <div className="col-md-4">
                    <Card className="bg-danger p-2">

                        <Card.Img
                            variant="top"
                            src="https://media.wired.com/photos/59a73afaf9fe190b712e063b/3:2/w_2560%2Cc_limit/Daimler-Smart-Car--TA.jpg"
                            className="bg-white"
                            style={{
                                height: "400px",
                                objectFit: "cover"
                            }}
                        />

                        <Card.Body className="text-center p-1">
                            <Card.Text>
                                Some text inside the first card
                            </Card.Text>
                        </Card.Body>

                    </Card>
                </div>

            </div>
        </div>
    )
}