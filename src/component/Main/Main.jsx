import conference1 from "../../assets/conference1.png"
import Dr from "../../assets/Image.png"
import Dr1 from "../../assets/Image1.png"
import Dr2 from "../../assets/Image2.png"
import Dr3 from "../../assets/Image3.png"
const Main = () => {
    return (
        <div className="m-5">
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
            <h1 className="flex justify-center font-bold text-3xl mt-5">Meet the Speakers</h1>
            <div className="mt-10 grid grid-cols-2 gap-10">
                <div className="border border-gray-300 rounded-2xl ">
                    <img className="bordre rounded-t-2xl mb-3 w-full" src={Dr} alt="" />
                    <p className="text-blue-800 font-semibold pl-5">AI / ML</p>
                    <h1 className="font-bold text-2xl pl-5">Andrej Karpathy</h1>
                    <p className="pl-5">Pretraining team, Anthropic</p>
                </div>
                <div className="border border-gray-300 rounded-2xl ">
                    <img className="bordre rounded-t-2xl mb-3 w-full" src={Dr1} alt="" />
                    <p className="text-blue-800 font-semibold pl-5">Cloud & DevOps</p>
                    <h1 className="font-bold text-2xl pl-5">Demis Hassabis</h1>
                    <p className="pl-5">Co-Founder and CEO, Google DeepMind</p>
                </div>
                <div className="border border-gray-300 rounded-2xl ">
                    <img className="bordre rounded-t-2xl mb-3 w-full" src={Dr2} alt="" />
                    <p className="text-blue-800 font-semibold pl-5">Frontend</p>
                    <h1 className="font-bold text-2xl pl-5">Gary Marcus</h1>
                    <p className="pl-5">Staff Engineer, Vercel</p>
                </div>
                <div className="border border-gray-300 rounded-2xl ">
                    <img className="bordre rounded-t-2xl mb-3 w-full" src={Dr3} alt="" />
                    <p className="text-blue-800 font-semibold pl-5">Security</p>
                    <h1 className="font-bold text-2xl pl-5">Mustafa Suleyman</h1>
                    <p className="pl-5">CEO of Microsoft AI</p>
                </div>
            </div>

        </div>
    );
};

export default Main;