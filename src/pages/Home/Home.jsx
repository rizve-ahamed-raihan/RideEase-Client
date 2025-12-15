import { Helmet } from "@dr.pogodin/react-helmet";
import { BiRfid } from "react-icons/bi";
import { FaAmazonPay, FaIdCard } from "react-icons/fa";
import { FaBusSimple } from "react-icons/fa6";
import { GrLocation, GrSecure } from "react-icons/gr";
import { IoTicket } from "react-icons/io5";
import { TbGps, TbGpsFilled } from "react-icons/tb";
import { NavLink } from "react-router-dom";

const Home = () => {
    return (


        <div className="w-full  relative overflow-hidden inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/map2.png')" }}>

            <Helmet>
                <title>Home | RideEase</title>
            </Helmet>
            {/* Foreground Content */}

            <div className="w-[95%] flex flex-row rounded-b-[24px] items-center justify-center m-auto  p-10 bg-[#E0D9D9]">
                <div className="relative z-10 flex flex-col items-start justify-center h-full w-[49%] text-black">
                    <h1 className="font-alansans text-[48px] font-bold mb-4">
                        RideEase - Smart Bus Ticketing Simplified
                    </h1>
                    <p className="text-lg font-roboto text-[#4B5563] mb-6">
                        Track your bus, manage balance and view ride <br /> history - all in one place.
                    </p>
                    <NavLink to="/login"> <button className="btn bg-[#19a69f] hover text-white font-roboto text-[18px]  px-6 py-2 rounded-2xl">
                        Sign in to Continue
                    </button></NavLink>
                </div>
                <img src={"/bus.png"} alt="" className="w-[48%] h-auto rounded-[18px]" />

            </div>
            {/* <div className=" flex flex-row content-center items-center justify-center p-10">
                <div className="relative z-10 flex flex-col items-start justify-center h-full w-[49%] text-black">
                    <h1 className="font-alansans text-[48px] font-bold mb-4">
                        RideEase - Smart Bus Ticketing Simplified
                    </h1>
                    <p className="text-lg font-roboto text-[#4B5563] mb-6">
                        Track your bus, manage balance and view ride <br /> history - all in one place.
                    </p>
                    <NavLink to="/login"> <button className="btn bg-[#19a69f] hover text-white font-roboto text-[18px]  px-6 py-2 rounded-2xl">
                        Sign in to Continue
                    </button></NavLink>
                </div>
                <img src={"/bus.png"} alt="" className="w-[48%] h-auto rounded-[18px]" />
            </div> */}

            <div className="mt-[40px] flex flex-row gap-10 justify-around items-center">
                <div className="w-[300px] h-[150px] rounded-[18px] flex flex-col px-5 items-center justify-center bg-[#E0D9D9] overflow-hidden shadow-sm transition-all duration-500 hover:-translate-y-2 ">
                    <h3 className="font-roboto text-[18px] ">Active User</h3>
                    <div className="flex flex-row gap-2">
                        <h3 className="font-roboto text-[42px] font-bold">100k+</h3>
                        <div className="avatar-group -space-x-6">
                            <div className="avatar">
                                <div className="w-12">
                                    <img src="https://img.daisyui.com/images/profile/demo/batperson@192.webp" />
                                </div>
                            </div>
                            <div className="avatar">
                                <div className="w-12">
                                    <img src="https://img.daisyui.com/images/profile/demo/spiderperson@192.webp" />
                                </div>
                            </div>
                            <div className="avatar">
                                <div className="w-12">
                                    <img src="https://img.daisyui.com/images/profile/demo/averagebulk@192.webp" />
                                </div>
                            </div>
                            <div className="avatar avatar-placeholder">
                                <div className="bg-neutral text-neutral-content w-12">
                                    <span>+99</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                <div className="w-[300px] h-[150px] rounded-[18px] flex flex-col px-5 justify-center items-center bg-[#E0D9D9] overflow-hidden shadow-sm transition-all duration-500 hover:-translate-y-2 ">
                    <h3 className="font-roboto text-[18px] ">Tickets Sold</h3>
                    <div className="flex flex-row items-center justify-items-start gap-10">
                        <h3 className="font-roboto text-[42px] font-bold">1M+</h3>
                        <IoTicket className="text-[42px]"></IoTicket>
                    </div>

                </div>
                <div className="w-[300px] h-[150px] rounded-[18px] flex flex-col px-5 justify-center items-center bg-[#E0D9D9] overflow-hidden shadow-sm transition-all duration-500 hover:-translate-y-2 ">
                    <h3 className="font-roboto text-[18px] ">Bus Tracked</h3>
                    <div className="flex flex-row items-center justify-items-start gap-10">
                        <h3 className="font-roboto text-[42px] font-bold">2k+</h3>
                        <TbGpsFilled className="text-[52px]"></TbGpsFilled>
                    </div>

                </div>
            </div>

            <div className="w-full bg-white py-5 flex flex-col mt-10 justify-center items-center">
                <h3 className="font-alansans text-[32px] font-black">Features</h3>
                <div className='flex flex-row justify-around w-full mt-10'>
                    <div className='flex flex-col justify-center items-center w-[200px] gap-3 border-2 p-3 rounded-[12px] overflow-hidden shadow-sm transition-all duration-500 hover:-translate-y-2'>
                        <BiRfid className='text-[60px]'></BiRfid>
                        <h3 className='font-alansans text-[24px] font-bold text-[#19a69f]'>RFID</h3>
                    </div>
                    <div className='flex flex-col justify-center items-center w-[200px] gap-3 border-2 p-3 rounded-[12px] overflow-hidden shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl'>
                        <TbGps className='text-[60px]'></TbGps>
                        <h3 className='font-alansans text-[24px] font-bold text-[#19a69f]'>GPS Fare</h3>
                    </div>
                    <div className='flex flex-col justify-center items-center w-[200px] gap-3 border-2 p-3 rounded-[12px] overflow-hidden shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl'>
                        <GrLocation className='text-[60px]'></GrLocation>
                        <h3 className='font-alansans text-[24px] font-bold text-[#19a69f]'>Live Tracking</h3>
                    </div>
                    <div className='flex flex-col justify-center items-center w-[200px] gap-3 border-2 p-3 rounded-[12px] overflow-hidden shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl'>
                        <GrSecure className='text-[60px]'></GrSecure>
                        <h3 className='font-alansans text-[24px] font-bold text-[#19a69f]'>Secure</h3>
                    </div>
                </div>

            </div>
            {/* How it works section */}
            <div className="w-full bg-white py-5 flex flex-col mt-10 justify-center items-center">
                <h3 className="font-alansans text-[42px] font-black">How it Works</h3>

                <div className="flex flex-row justify-around w-full mt-10">
                    <div className="flex flex-col items-center overflow-hidden transition-all duration-500 hover:-translate-y-2">
                        <div className="w-[150px] h-[150px] rounded-full bg-[#E0D9D9] flex justify-center items-center mt-10 mx-auto">
                            <FaIdCard className="text-[64px]"></FaIdCard>
                        </div>
                        <p className="font-roboto text-[32px] font-light">Tap In</p>
                    </div>
                    <div className="flex flex-col items-center overflow-hidden transition-all duration-500 hover:-translate-y-2">
                        <div className="w-[150px] h-[150px] rounded-full bg-[#E0D9D9] flex justify-center items-center mt-10 mx-auto">
                            <FaBusSimple className="text-[64px]"></FaBusSimple>
                        </div>
                        <p className="font-roboto text-[32px] font-light">Travel</p>
                    </div>
                    <div className="flex flex-col items-center overflow-hidden transition-all duration-500 hover:-translate-y-2 ">
                        <div className="w-[150px] h-[150px] rounded-full bg-[#E0D9D9] flex justify-center items-center mt-10 mx-auto">
                            <FaAmazonPay className="text-[64px]"></FaAmazonPay>
                        </div>
                        <p className="font-roboto text-[32px] font-light">Pay</p>
                    </div>
                </div>
            </div>
            <div className="bg-white w-[98%] h-auto rounded-[18px] p-10 mx-auto flex flex-row mt-10 mb-10 justify-around">
                <h3 className="font-alansans text-[36px] font-bold mb-4">About RideEase</h3>
                <p className="w-[60%] font-roboto">
                    RideEase is a cutting-edge bus ticketing application designed to streamline your travel experience. With RideEase, you can easily book tickets, track bus locations in real-time, and manage your ride history all from the convenience of your smartphone. Our user-friendly interface ensures that you can navigate through the app effortlessly, making your journey hassle-free. Whether you're a daily commuter or an occasional traveler, RideEase is here to make your bus rides smarter and more efficient. Join us today and experience the future of bus ticketing!
                </p>
            </div>
        </div>
    );
};

export default Home;  