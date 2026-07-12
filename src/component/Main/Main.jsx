import conference1 from "../../assets/conference1.png"
const Main = () => {
    return (
        <div className="relative">
            <img className="w-full" src={conference1} alt="" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <h1 className="text-white font-bold text-5xl mb-5">Code. Connect. Create</h1>
                <p className="text-white">Join 4,000+ engineers, founders, and builders at the premier developer</p>
                <p className="text-white"> conference of 2026. Three days of cutting-edge talks, hands-on workshops,</p>
                <p className="text-white">and meaningful connections.</p>
                     
                     
                
                <div>
                    <a className="absolute bottom-10 left-1/2 -translate-x-1/2 btn bg-blue-600 text-white rounded-xl">Register Now</a>
                </div>
                     
            </div>
        </div>
    );
};

export default Main;