import { CheckCircle, ArrowRight, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Confetti from "react-confetti";

const PurchaseSuccessPage = () => {
	const [isProcessing, setIsProcessing] = useState(true);

	useEffect(() => {
		// Simulate a brief verification delay to look professional
		const timer = setTimeout(() => {
			setIsProcessing(false);
		}, 1500);
		return () => clearTimeout(timer);
	}, []);

	if (isProcessing) {
		return (
			<div className='h-screen flex items-center justify-center bg-beige'>
				<div className='text-center'>
					<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto'></div>
					<p className='mt-4 text-darkBrown font-semibold'>Finalizing your order...</p>
				</div>
			</div>
		);
	}

	return (
		<div className='h-screen flex items-center justify-center px-4 bg-beige'>
			<Confetti
				numberOfPieces={150}
				recycle={false}
				colors={["#78350f", "#d97706", "#f5f5f4"]} // Your theme colors!
			/>

			<div className='max-w-md w-full bg-white rounded-lg shadow-xl overflow-hidden relative z-10 border border-primary/10'>
				<div className='p-6 sm:p-8'>
					<div className='flex justify-center'>
						<CheckCircle className='text-accent w-16 h-16 mb-4' />
					</div>
					<h1 className='text-2xl sm:text-3xl font-bold text-center text-primary mb-2'>
						Purchase Successful!
					</h1>

					<p className='text-stone-600 text-center mb-2'>
						Thank you for your order. We're processing it now.
					</p>
					<p className='text-primary text-center text-sm font-bold mb-6'>
						Check your email for the receipt.
					</p>

					<div className='bg-beige rounded-lg p-4 mb-6 border border-stone-100'>
						<div className='flex items-center justify-between mb-2'>
							<span className='text-sm text-stone-500'>Order Number</span>
							<span className='text-sm font-bold text-darkBrown'>#TRBX-{Math.floor(Math.random() * 10000)}</span>
						</div>
						<div className='flex items-center justify-between'>
							<span className='text-sm text-stone-500'>Status</span>
							<span className='text-sm font-bold text-accent'>Confirmed</span>
						</div>
					</div>

					<div className='space-y-4'>
						<button className='w-full bg-primary hover:bg-primary-hover text-white font-bold py-2 px-4 rounded-lg transition duration-300 flex items-center justify-center'>
							<ShoppingBag className='mr-2' size={18} />
							Track Order
						</button>

						<Link
							to={"/"}
							className='w-full bg-stone-100 hover:bg-stone-200 text-darkBrown font-bold py-2 px-4 rounded-lg transition duration-300 flex items-center justify-center'
						>
							Continue Shopping
							<ArrowRight className='ml-2' size={18} />
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
};

export default PurchaseSuccessPage;