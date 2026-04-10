import Coupon from "../models/coupon.model.js";
import Order from "../models/order.model.js";

// This replaces the Stripe/Razorpay logic with a simple Mock version
export const createCheckoutSession = async (req, res) => {
	try {
		const { products, couponCode } = req.body;

		if (!Array.isArray(products) || products.length === 0) {
			return res.status(400).json({ error: "Invalid or empty products array" });
		}

		// Calculate total for the database record
		let totalAmount = 0;
		products.forEach((product) => {
			totalAmount += product.price * (product.quantity || 1);
		});

		// Apply coupon math if one was sent
		if (couponCode) {
			const coupon = await Coupon.findOne({ code: couponCode, isActive: true });
			if (coupon) {
				totalAmount -= (totalAmount * coupon.discountPercentage) / 100;
			}
		}

		// Instead of calling Stripe, we just return a success signal
		// and a fake ID to keep the frontend happy
		res.status(200).json({
			id: "MOCK_SESSION_" + Date.now(),
			success: true,
			totalAmount: totalAmount
		});
	} catch (error) {
		console.error("Error in mock checkout:", error);
		res.status(500).json({ message: "Error processing checkout", error: error.message });
	}
};

// This function handles the actual "Saving" of the order after the mock checkout
export const checkoutSuccess = async (req, res) => {
	try {
		const { products, amount, couponCode } = req.body;

		const newOrder = new Order({
			user: req.user._id,
			products: products.map((p) => ({
				product: p._id,
				quantity: p.quantity,
				price: p.price,
			})),
			totalAmount: amount,
			stripeSessionId: "MOCK_PAYMENT_" + Date.now(), // Fake ID for the database
		});

		await newOrder.save();

		// Deactivate coupon if used
		if (couponCode) {
			await Coupon.findOneAndUpdate({ code: couponCode }, { isActive: false });
		}

		res.status(200).json({
			success: true,
			message: "Order created successfully (Mock)",
			orderId: newOrder._id
		});
	} catch (error) {
		console.error("Error creating order:", error);
		res.status(500).json({ message: "Error saving order" });
	}
};