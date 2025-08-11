import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth, UserButton } from '@clerk/clerk-react';

const NavbarComponent = () => {
    const { isSignedIn } = useAuth();

    return (
        <>
            <Navbar bg="light" variant="light" className="border-bottom" sticky="top">
                <Container>
                    <Navbar.Brand>
                        <Link to="/" className="text-decoration-none text-black">
                            <img src="/images/Logo2.png" alt="Logo" className="logo-image" height="40" width="210" />
                        </Link>
                    </Navbar.Brand>

                    <Nav className="me-auto">
                        <NavLink to="/" className="mx-2 text-decoration-none text-black">Home</NavLink>
                        {isSignedIn && (
                            <>
                                <NavLink to="/details" className="mx-2 text-decoration-none text-black">Details</NavLink>
                                <NavLink to="/preview" className="mx-2 text-decoration-none text-black">Preview</NavLink>
                            </>
                        )}
                        <NavLink to="/about" className="mx-2 text-decoration-none text-black">About US</NavLink>
                    </Nav>

                    <Nav>
                        {isSignedIn && (
                            <div className="d-flex align-items-center">
                                <UserButton afterSignOutUrl="/" />
                            </div>
                        )}
                    </Nav>
                </Container>
            </Navbar>
            <Outlet />
        </>
    );
};

export default NavbarComponent;