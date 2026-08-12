import { Nav, NavLink } from "react-bootstrap"

export default function Header() {
    return (
        <nav navbar navbar-expand-lg navbar-dark style={{ backgroundColor: "#FFB347" }} >
            <div className="container-fluid d-flex">
                {/* logo */}
                <div className="px-5">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/6/68/Logo_FPT_Education.png" width="200"
                        height="80" alt="logo" />
                </div>

                {/* menu */}
                
                    <div className="d-flex gap-4 px-3 mt-4" style={{ color: 'blue' }}>
                    <NavLink to="/" className="nav-link">
                        Trang Chủ
                    </NavLink>
                    <NavLink to="/" className="nav-link">
                        Ngành học
                    </NavLink>
                    <NavLink to="/" className="nav-link">
                        Tuyển Sinh
                    </NavLink>
                    <NavLink to="/" className="nav-link">
                        Sinh viên
                    </NavLink>
                </div>
                
                <div className="ms-auto mt-4 px-5"  style={{  height: "50px"}}  >
                    Search: 
                    <input type="text"/>
                </div>
            </div>
        </nav>
    )
}