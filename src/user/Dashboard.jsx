import { use } from 'react';
import { AuthContext } from '../provider/AuthContext';
import { NavLink } from 'react-router-dom';
import { FaFingerprint } from 'react-icons/fa';
import { RiMoneyPoundBoxFill } from 'react-icons/ri';
import { Helmet } from '@dr.pogodin/react-helmet';
import { Map } from '@vis.gl/react-google-maps';


const Dashboard = () => {
    const { user } = use(AuthContext);
    const links = <>
        <li><NavLink to="/" className="font-roboto text-[18px] font-semibold">Home</NavLink></li>
        {user && <>
            <li><NavLink to="/dashboard" className="font-roboto text-[18px] font-semibold">Dashboard</NavLink></li>
        </>
        }
        <li><NavLink to="/about" className="font-roboto text-[18px] font-semibold">About</NavLink></li>
        <li><NavLink to="/contact" className="font-roboto text-[18px] font-semibold">Contact</NavLink></li>
    </>

    return (
        <div className='flex flex-row'>
            <Helmet>
                <title>Dashboard | RideEase</title>
            </Helmet>
            {/* Side Panel */}
            <div className='bg-[#E0D9D9] min-h-screen w-[20%] py-10'>
                <ul className='text-white text-[32px] font-roboto font-semibold px-5 flex justify-center flex-col'>
                    {links}
                </ul>
            </div>
            {/* Main Content */}
            <div className='p-5 w-[80%]'>
                {/* Profile */}
                <div className='flex flex-row justify-between px-10 items-center '>
                    <div className='px-5 py-5 flex flex-col justify-center border-1 rounded-[16px] h-[150px]'>
                        <h3 className='font-alansans text-[24px] font-semibold'>{user.displayName}</h3>
                        <p className='font-alansans text-[18px] font-light'>RFID ID : Will be taken from database</p>
                        <p className='text-[18px] font-alansans font-light flex flex-row items-center gap-2'><FaFingerprint className='text-[24px] text-[#19a69f]' />Fingerprint Verified</p>
                    </div>
                    <div className='px-5 py-5 flex flex-col justify-center border-1 rounded-[16px] h-[150px]'>
                        <h3 className='font-alansans text-[32px]'>Balance</h3>
                        <p className='text-[18px] font-alansans font-light flex flex-row items-center gap-2'><RiMoneyPoundBoxFill className='text-[24px] text-[#19a69f]' />Will be taken from database</p>
                        <NavLink to="/recharge">
                            <button className='btn font-alansans text-[18px] font-medium overflow-hidden shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl bg-[#19a69f]'>Recharge</button>
                        </NavLink>
                    </div>
                </div>

                {/* History Section */}
                <div className='mt-10'>
                    <h3 className='font-alansans text-[24px] font-semibold'>Ride History</h3>
                    <div className='flex flex-col'>
                        {/* Map through ride history data */}
                        <p>Map through ride history data</p>
                    </div>
                </div>

                {/* Map Section */}
                <div className='mt-10'>
                    <h3 className='font-alansans text-[24px] font-semibold'>Live Bus Tracking</h3>
                    <div className='w-full h-[400px] border-2 mt-5 rounded-[18px] overflow-hidden'>
                        {/* Map Component */}
                        <Map>

                        </Map>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;