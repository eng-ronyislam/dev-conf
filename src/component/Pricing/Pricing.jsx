

const Pricing = () => {
    return (
        <div className="m-5">
            <h1 className="flex justify-center mt-30 font-bold text-3xl">Secure Your Spot</h1>
            <p className="flex justify-center">Early-bird pricing ends August 15, 2026.</p>
            <div className="grid grid-cols-3 gap-10 mt-10">
                <div className="border-2 border-cyan-100 p-5 rounded-2xl">
                    <div className="border-b-2 border-b-gray-200">
                        <p className="text-gray-400">Standard</p>
                        <h1 className="text-3xl font-bold">$399</h1>
                        <p className="text-gray-400 mb-8">per person</p>
                    </div>
                    <div className="p-5 mt-5">
                        <ul className="list-disc marker:text-blue-600">
                            <li>Access to all 3 conference days</li>
                            <li>48 curated technical talks</li>
                            <li>2 workshop sessions</li>
                            <li>Networking lunch & coffee breaks</li>
                            <li>Conference swag bag</li>
                            <li>Digital recordings (30 days)</li>
                        </ul>
                        <a className="btn border border-blue-500 w-full mt-5 rounded-xl text-blue-600">Get Standard</a>
                    </div>
                </div>
                <div className="border-2 border-cyan-100 p-5 bg-black rounded-2xl">
                    <div className="border-b-2 border-b-gray-800 ">
                        <p className="text-blue-400">Pro</p>
                        <h1 className="text-3xl text-white font-bold">$749</h1>
                        <p className="text-gray-400 mb-8">per person</p>
                    </div>
                    <div className="p-5 mt-5">
                        <ul className="list-disc marker:text-blue-600 text-white">
                            <li>Everything in Standard</li>
                            <li>Unlimited workshop access</li>
                            <li>Speaker meet & greet</li>
                            <li>VIP networking dinner</li>
                            <li>Lifetime recording access</li>
                            <li>1-on-1 mentorship (30 min)</li>
                        </ul>
                        <a className="btn border border-blue-500 bg-blue-600 w-full mt-5 rounded-xl text-white">Get Pro</a>
                    </div>
                </div>
                <div className="border-2 border-cyan-100 p-5 rounded-2xl">
                    <div className="border-b-2 border-b-gray-200">
                        <p className="text-gray-400">Team</p>
                        <h1 className="text-3xl font-bold">$5,999</h1>
                        <p className="text-gray-400 mb-8">up to 10 people</p>
                    </div>
                    <div className="p-5 mt-5">
                        <ul className="list-disc marker:text-blue-600">
                            <li>Everything in Pro (10 seats)</li>
                            <li>Dedicated team lounge access</li>
                            <li>Private workshop booking</li>
                            <li>Company logo on event page</li>
                            <li>Recruitment booth (1 day)</li>
                            <li>Priority customer support</li>
                        </ul>
                        <a className="btn border border-black font-semibold w-full mt-5 rounded-xl text-black">Contact Us</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Pricing;