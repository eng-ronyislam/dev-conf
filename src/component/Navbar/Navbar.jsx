import Container from "../../assets/Container.png"
const Navbar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 pl-20 pr-20">
                <div className="navbar-start gap-2">
                    <img src={Container} alt="" />
                    <div className="flex flex-col gap-0">
                        <h3 className="font-bold"> DEVCONF</h3>
                        <h3 className="font-bold">2026</h3>
                    </div>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        <li><a>Speakers</a></li>
                        <li><a>Schedule</a></li>
                        <li><a>Tracks</a></li>
                        <li><a>Venue</a></li>
                        <li><a>Blog</a></li>
                    </ul>
                </div>
                <div className="navbar-end ">
                    <a className="btn bg-blue-600 rounded-xl text-white">Register Now</a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;