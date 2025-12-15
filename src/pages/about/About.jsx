import { Helmet } from '@dr.pogodin/react-helmet';
import { BiRfid } from 'react-icons/bi';
import { GrLocation, GrSecure } from 'react-icons/gr';
import { TbGps } from 'react-icons/tb';

const About = () => {
    return (
        <div className='mt-30'>
            <Helmet>
                <title>About | RideEase</title>
            </Helmet>
            <div className="flex flex-col items-center justify-center gap-20 p-10">
                {/* First section */}
                <div className="w-[80%] flex flex-row  items-center justify-around">
                    <div className="">
                        <h3 className="font-alansans text-[32px] font-bold text-[#19a69f]">RideEase</h3>
                        <h3 className="font-alansans text-[24px] font-bold">Smarter, Fairer, Safer City Travel</h3>
                        <p className="font-roboto text-[14px] text-[#96A78D]">Tap in. Tap out. Pay only for the distance you ride.</p>
                    </div>
                    <div className="border-2 border-[#19a69f] rounded-[12px] h-[200px] w-[200px]">
                        <img src="/BusRfid.png" alt="" className="w-full h-full object-contain rounded-[12px]" />
                    </div>
                </div>

                {/* Second section */}
                <div className="w-[80%] flex flex-row items-center justify-around">
                    <div className="border-2 border-[#19a69f] rounded-[12px] h-[200px] w-[200px]">
                        <img src="/BusRfid.png" alt="" className="w-full h-full object-contain rounded-[12px]" />
                    </div>
                    <div className="">
                        <h3 className="font-alansans text-[32px] font-bold text-black">Our Story</h3>
                        <p className="font-roboto text-[14px] text-[#96A78D]">
                            RideEase was built to make bus travel simple, fair, and secure. With RFID cards, <br /> fingerprint security, GPS-based fares, and live bus tracking, we ensure every journey <br /> is transparent and hassle-free.
                        </p>
                    </div>

                </div>
                {/* Third section */}
                <div className=" mx-auto my-20 flex flex-col items-center justify-center gap-10">
                    <div className='flex justify-center'>
                        <h3 className="font-alansans text-[32px] font-bold text-start">Key Highlights</h3>
                    </div>
                    <div className='flex flex-row gap-10 mt-10 w-full justify-around'>
                        <div className='flex flex-col justify-center items-center w-[200px] gap-3 border-2 p-3 rounded-[12px] overflow-hidden shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl'>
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

                {/* Fourth section */}
                <div className='flex flex-col justify-center items-center w-full'>
                    <h3 className="font-alansans text-[32px] font-bold text-black">About the Developers</h3>
                    <div className='flex flex-row gap-10'>
                        <div className='w-[220px] rounded-2xl flex flex-col items-center justify-center overflow-hidden shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl'>
                            <div className='w-[200px] h-[320px] border-2 rounded-[12px] flex justify-center items-center overflow-x-auto mt-10'>
                                <img src="/public/rabby-bg.png" alt="" className='w-[300]' />
                            </div>
                            <h1 className='font-alansans text-[24px] font-bold'>Md. Ariful Islam</h1>
                            <p className='font-roboto text-[14px]'>Lead Developer</p>
                        </div>
                        <div className='w-[220px] rounded-2xl flex flex-col items-center justify-center overflow-hidden shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl'>
                            <div className='w-[200px] h-[320px] border-2 rounded-[12px] flex justify-center items-center overflow-x-auto mt-10'>
                                <img src="/public/tanna.png" alt="" className='w-[300]' />
                            </div>
                            <h1 className='font-alansans text-[24px] font-bold'>Shaharia Tanna</h1>
                            <p className='font-roboto text-[14px]'>Frontend Developer</p>
                        </div>
                        <div className='w-[220px] rounded-2xl flex flex-col items-center justify-center overflow-hidden shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl'>
                            <div className='w-[200px] h-[320px] border-2 rounded-[12px] flex justify-center items-center  mt-10'>
                                <img src="/public/afridi.png" alt="" className='w-[300]' />
                            </div>
                            <h1 className='font-alansans text-[24px] font-bold'>Shahed Afridi</h1>
                            <p className='font-roboto text-[14px]'>Backend Developer</p>
                        </div>
                        <div className='w-[220px] rounded-2xl flex flex-col items-center justify-center overflow-hidden shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl'>
                            <div className='w-[200px] h-[320px] border-2 rounded-[12px] flex justify-center items-center  mt-10'>
                                <img src="/public/rizve.png" alt="" className='w-[300]' />
                            </div>
                            <h1 className='font-alansans text-[24px] font-bold'>Rizve Ahamed Raihan</h1>
                            <p className='font-roboto text-[14px]'>Backend Developer</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default About;