import { Link } from "react-router-dom";

function Navbar() {
    return (
        <>
            <div classNameName="container">
                <header className="d-flex justify-content-center py-3">
                    <ul className="nav nav-pills">
                        <li className="nav-item">
                            {/* <a href="#" className="nav-link active" aria-current="page">Home</a> */}
                            <Link to="/" className="nav-link active">Home</Link>
                        </li>
                        <li className="nav-item">
                            <a href="#" className="nav-link">Features</a>
                        </li>
                        <li className="nav-item">
                            {/* <a href="#" className="nav-link">Services</a> */}
                            <Link to="/Service" className="nav-link" >Services</Link>
                        </li>
                        <li className="nav-item">
                            <a href="#" className="nav-link">FAQs</a>
                        </li>
                        <li className="nav-item">
                            {/* <a href="#" className="nav-link">About</a> */}

                            <Link to="/about" className="nav-link" >About</Link>

                        </li>
                    </ul>
                </header>
            </div>
        </>
    )
}

export default Navbar;