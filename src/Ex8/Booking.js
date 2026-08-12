import {
    Alert,
    Form,
    InputGroup,
    Button,
    Row,
    Col
} from "react-bootstrap";

export default function Booking() {
    return (
        <div className="container mt-4">
            <div className="border p-3">

                <Alert variant="warning">
                    <div className="d-flex justify-content-between">
                        <span></span>
                        <span>×</span>
                    </div>
                </Alert>

                <h2>Form đặt vé máy bay</h2>

                {/* Họ tên */}
                <Form.Group className="mb-3">
                    <Form.Label>Họ tên</Form.Label>

                    <InputGroup>
                        <InputGroup.Text>♙</InputGroup.Text>

                        <Form.Control
                            type="text"
                            placeholder="Họ tên"
                        />

                        <InputGroup.Text>vnđ</InputGroup.Text>
                    </InputGroup>

                    <Form.Text>
                        Phải nhập 5 ký tự, in hoa...
                    </Form.Text>
                </Form.Group>

                {/* Địa chỉ */}
                <Form.Group className="mb-3">
                    <Form.Label>Địa chỉ</Form.Label>

                    <Form.Control
                        type="text"
                    />

                    <Form.Text>
                        Phải nhập 5 ký tự, in hoa...
                    </Form.Text>
                </Form.Group>

                {/* Đi từ - Đến */}
                <Row className="mb-3">

                    <Col>
                        <Form.Label>Đi từ</Form.Label>

                        <Form.Select>
                            <option>Hà nội</option>
                            <option>Đà Nẵng</option>
                            <option>TP Hồ Chí Minh</option>
                        </Form.Select>
                    </Col>

                    <Col>
                        <Form.Label>Đến</Form.Label>

                        <Form.Select>
                            <option>Hà nội</option>
                            <option>Đà Nẵng</option>
                            <option>TP Hồ Chí Minh</option>
                        </Form.Select>
                    </Col>

                </Row>

                {/* Chiều đi */}
                <Form.Label>
                    Chọn chiều đi (Khứ hồi)
                </Form.Label>

                <Form.Check
                    type="checkbox"
                    label="Đi"
                />

                <Form.Check
                    type="checkbox"
                    label="Về"
                />

                {/* Button */}
                <Button
                    variant="primary"
                    className="w-100 mt-3"
                >
                    Đặt vé
                </Button>

            </div>
        </div>
    );
}