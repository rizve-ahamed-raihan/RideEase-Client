import { Outlet, useLocation } from 'react-router-dom';
import NavBar from '../shared/NavBar';
import Footer from '../shared/Footer';

const RootLayouts = () => {
    const location = useLocation();
    const hideLayout = location.pathname === "/login" || location.pathname === "/register";
    return (
        <div>
            {!hideLayout && <NavBar />}
            <Outlet />
            {!hideLayout && <Footer />}
        </div>
    );
};

export default RootLayouts;