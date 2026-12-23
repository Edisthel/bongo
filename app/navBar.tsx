import Link from "next/link";

const NavBar = () => {
    return (
        <nav className="container bg-green-900 mx-auto flex justify-between items-center fixed w-full top-0">
            <div>
                <div className="flex items-center space-x-4 text-xl md:text-xl font-extrabold tracking-tight mb-4 leading-tight">
                    <Link href="/" className="text-black-900 hover:text-white">FBM</Link>
                    <Link href="/cfb" className="text-gray-300 hover:text-white">CFB</Link>
                    <Link href="/gestion" className="text-gray-300 hover:text-white">Service</Link>
                    <Link href="/news" className="text-gray-300 hover:text-white">News</Link>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;