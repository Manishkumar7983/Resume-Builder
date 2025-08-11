// filepath: d:\Resume-Builder-Almabetter-Project-main\src\routes\index.js
import Home from "../pages/Home/Home";
import Details from "../pages/Details/Details";
import About from "../pages/About/About";
import ErrorBoundary from "../pages/Error/ErrorBoundary";
import PdfComponent from "../pages/PdfComponent/PdfComponent";
import Login from "../pages/login/login";
import NavbarComponent from "../components/Navbar";

export const routes = [
    {
        path: '/',
        element: <NavbarComponent />,
        errorElement: <ErrorBoundary />,
        children: [
            {
                path: '/',
                element: <Home />
            },
            {
                path: '/preview',
                element: <PdfComponent />
            },
            {
                path: '/details',
                element: <Details />
            },
            {
                path: '/about',
                element: <About />
            },
            {
                path: '/login',
                element: <Login />
            },
        ]
    }
];