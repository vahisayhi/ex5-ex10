import { Card, Button, Form } from "react-bootstrap";

export default function StudentList() {
    const students = [
        {
            id: "DE160182",
            name: "Nguyễn Hữu Quốc Khánh",
            location: "DaNang",
            image: "LINK_ANH_1"
        },
        {
            id: "DE160377",
            name: "Choy Vĩnh Thiện",
            location: "QuangNam",
            image: "LINK_ANH_2"
        },
        {
            id: "DE160547",
            name: "Đỗ Nguyên Phúc",
            location: "QuangNam",
            image: "LINK_ANH_3"
        },
        {
            id: "DE170049",
            name: "Lê Hoàng Minh",
            location: "DaNang",
            image: "LINK_ANH_4"
        }
    ];

    return (
        <div className="container">

            {/* Breadcrumb */}
            <div className="mt-3 mb-4">
                <span className="bg-light p-2">
                    <span className="text-warning">Home</span>
                    {" / "}
                    Students
                </span>
            </div>

            {/* Title */}
            <h3 className="text-center mb-3">
                Students Detail
            </h3>

            {/* Students */}
            <div className="row g-2">
                {students.map((student) => (
                    <div className="col-6" key={student.id}>
                        <Card>

                            <Card.Img
                                variant="top"
                                src={student.image}
                                style={{ height: "170px", objectFit: "cover" }}
                            />

                            <Card.Body className="text-center">

                                <div className="mb-2">
                                    {student.id}
                                </div>

                                <div className="d-flex justify-content-between">
                                    <span>{student.name}</span>

                                    <span>{student.location}</span>
                                </div>

                                <div className="d-flex justify-content-between mt-1">
                                    <Form.Check
                                        type="radio"
                                        label="Absent"
                                        name={student.id}
                                    />

                                    <Form.Check
                                        type="radio"
                                        label="Present"
                                        name={student.id}
                                    />
                                </div>

                                <Button
                                    variant="warning"
                                    size="sm"
                                    className="mt-2"
                                >
                                    Submit
                                </Button>

                            </Card.Body>
                        </Card>
                    </div>
                ))}
            </div>

        </div>
    );
}