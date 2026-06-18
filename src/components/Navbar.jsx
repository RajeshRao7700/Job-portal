const Navbar = () =>{
    return (
        <div>
            <div className="flex h-20 w-full bg-[#DCF1F2] p-5 items-center">
                <h1 className="text-3xl font-bold text-[#b6871b] w-1/5">Job Portal</h1>
                <ul className="flex text-blue-600 font-bold text-2xl gap-5 w-3/5 ">
                    <li>Home</li>
                    <li>Find Jobs</li>
                    <li>Job Alerts</li>
                    <li>Career Advice</li>
                </ul>
                <div className="flex text-2xl gap-5 ml-auto w-1/5 ">
                    <h1 className="font-bold pt-1">Login</h1>
                    <h1o className="flex text-xl font-bold justify-center items-center w-40 rounded-full h-10 bg-blue-600 text-white">Register Now</h1o>
                </div>
            </div>
        </div>
    )
}

export default Navbar;