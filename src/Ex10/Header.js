import { NavLink } from "react-router-dom";


export default function Header() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
            <div className="container-fluid px-5 d-flex align-items-center ">
                {/*logo */}
                <div>
                    <h3  className="text-white mb-0">Pizza House</h3>
                </div>

                {/* menu */}
                <div className="d-flex gap-4 ms-auto me-5" style={{ color: 'grey' }}>
                    <NavLink to="/" className="nav-link">
                        Home
                    </NavLink>
                    <NavLink to="/about" className="nav-link">
                        About Us
                    </NavLink>
                    <NavLink to="/contact" className="nav-link">
                        Contact
                    </NavLink>
                </div>

                {/* search */}
                <div className="input-group" style={{ width: "250px" }}>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search..."
                    />
                    <button className="btn btn-danger">
                        <i className="bi bi-search"></i>
                    </button>
                </div>
            </div>
        </nav>
    )
}