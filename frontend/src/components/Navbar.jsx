import { ShoppingCart, UserPlus, LogIn, LogOut, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { useUserStore } from "../stores/useUserStore";
import { useCartStore } from "../stores/useCartStore";

const Navbar = () => {
	const { user, logout } = useUserStore();
	const isAdmin = user?.role === "admin";
	const { cart } = useCartStore();

	return (
		/* Changed bg-beige-900 to bg-cream and border to primary */
		<header className='fixed top-0 left-0 w-full bg-cream bg-opacity-95 backdrop-blur-md shadow-sm z-40 transition-all duration-300 border-b border-primary/20'>
			<div className='container mx-auto px-4 py-3'>
				<div className='flex flex-wrap justify-between items-center'>
					{/* Updated Brand Name */}
					<Link to='/' className='text-2xl font-bold text-primary items-center space-x-2 flex'>
						TH <span className="text-accent">Curated</span>
					</Link>

					<nav className='flex flex-wrap items-center gap-4'>
						<Link to={"/"} className='text-darkBrown hover:text-accent font-medium transition duration-300'>
							Home
						</Link>
						{user && (
							<Link to={"/cart"} className='relative group text-darkBrown hover:text-accent transition duration-300'>
								<ShoppingCart className='inline-block mr-1' size={20} />
								<span className='hidden sm:inline'>Cart</span>
								{cart.length > 0 && (
									<span className='absolute -top-2 -left-2 bg-primary text-white rounded-full px-2 py-0.5 text-xs'>
										{cart.length}
									</span>
								)}
							</Link>
						)}
						{isAdmin && (
							<Link
								className='bg-primary hover:bg-primary-hover text-white px-3 py-1 rounded-md font-medium transition duration-300 flex items-center'
								to={"/secret-dashboard"}
							>
								<Lock className='inline-block mr-1' size={18} />
								<span className='hidden sm:inline'>Dashboard</span>
							</Link>
						)}

						{user ? (
							<button className='bg-stone-200 hover:bg-stone-300 text-darkBrown py-2 px-4 rounded-md flex items-center transition duration-300' onClick={logout}>
								<LogOut size={18} />
								<span className='hidden sm:inline ml-2'>Log Out</span>
							</button>
						) : (
							<>
								<Link to={"/signup"} className='bg-primary hover:bg-primary-hover text-white py-2 px-4 rounded-md flex items-center transition duration-300'>
									<UserPlus className='mr-2' size={18} />
									Sign Up
								</Link>
								<Link to={"/login"} className='bg-stone-200 hover:bg-stone-300 text-darkBrown py-2 px-4 rounded-md flex items-center transition duration-300'>
									<LogIn className='mr-2' size={18} />
									Login
								</Link>
							</>
						)}
					</nav>
				</div>
			</div>
		</header>
	);
};
export default Navbar;