import { motion } from "framer-motion";
import { useCartStore } from "../stores/useCartStore";
import { Link, useNavigate } from "react-router-dom";
import { MoveRight, Loader } from "lucide-react";
import axios from "../lib/axios";
import toast from "react-hot-toast";
import { useState } from "react";

const OrderSummary = () => {
	const { total, subtotal, coupon, isCouponApplied, cart, clearCart } = useCartStore();
	const [isProcessing, setIsProcessing] = useState(false);
	const navigate = useNavigate();

	const savings = subtotal - total;
	const formattedSubtotal = subtotal.toFixed(2);
	const formattedTotal = total.toFixed(2);
	const formattedSavings = savings.toFixed(2);

	const handlePayment = async () => {
		setIsProcessing(true);
		const toastId = toast.loading("Processing your request...");

		try {
			// Step 1: Call create-checkout-session (The Mock start)
			const res = await axios.post("/payments/create-checkout-session", {
				products: cart,
				couponCode: coupon ? coupon.code : null,
			});

			if (res.data.success) {
				// Step 2: Immediately call checkout-success to save the order to MongoDB
				const verifyRes = await axios.post("/payments/checkout-success", {
					products: cart,
					amount: total,
					couponCode: coupon ? coupon.code : null,
				});

				if (verifyRes.data.success) {
					setTimeout(() => {
						toast.success("Payment Verified! Order placed.", { id: toastId });
						clearCart();
						navigate("/purchase-success");
					}, 2000);
				}
			}
		} catch (error) {
			console.error("Checkout Error:", error);
			toast.error("Checkout failed. Please try again.", { id: toastId });
			setIsProcessing(false);
		}
	};

	return (
		<motion.div
			className='space-y-4 rounded-lg border border-primary/10 bg-white p-4 shadow-md sm:p-6'
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
		>
			<p className='text-xl font-bold text-primary'>Order summary</p>

			<div className='space-y-4'>
				<div className='space-y-2'>
					<dl className='flex items-center justify-between gap-4'>
						<dt className='text-base font-medium text-stone-500'>Original price</dt>
						<dd className='text-base font-bold text-darkBrown'>₹{formattedSubtotal}</dd>
					</dl>

					{savings > 0 && (
						<dl className='flex items-center justify-between gap-4'>
							<dt className='text-base font-medium text-stone-500'>Savings</dt>
							<dd className='text-base font-bold text-accent'>-₹{formattedSavings}</dd>
						</dl>
					)}

					<dl className='flex items-center justify-between gap-4 border-t border-stone-100 pt-2'>
						<dt className='text-lg font-bold text-darkBrown'>Total</dt>
						<dd className='text-lg font-bold text-primary'>₹{formattedTotal}</dd>
					</dl>
				</div>

				<motion.button
					className='flex w-full items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-primary-hover shadow-lg disabled:opacity-70'
					whileHover={{ scale: 1.02 }}
					whileTap={{ scale: 0.98 }}
					onClick={handlePayment}
					disabled={isProcessing || cart.length === 0}
				>
					{isProcessing ? <Loader className='animate-spin mr-2' size={18} /> : null}
					{isProcessing ? "Verifying..." : "Proceed to Checkout"}
				</motion.button>

				<div className='flex items-center justify-center gap-2'>
					<span className='text-sm text-stone-400'>or</span>
					<Link
						to='/'
						className='inline-flex items-center gap-2 text-sm font-bold text-accent hover:underline'
					>
						Continue Shopping
						<MoveRight size={16} />
					</Link>
				</div>
			</div>
		</motion.div>
	);
};
export default OrderSummary;