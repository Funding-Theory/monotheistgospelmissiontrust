import React from "react"
import { Button } from "@/components/ui/button"
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
	CardDescription,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { motion } from "framer-motion"
import { Gift, ShieldCheck, HeartHandshake } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

const DonatePage = () => {
	const { toast } = useToast()

	const handleDonation = (amount) => {
		toast({
			title: "Redirecting to Payment",
			description: `You are being redirected to Razorpay to complete your donation of $${amount}. Thank you!`,
		})
		// Placeholder for Razorpay integration.
		// In a real app, this would initiate the Razorpay checkout.
		console.log(`Attempting to donate $${amount} via Razorpay.`)
		// Example: window.location.href = `YOUR_RAZORPAY_PAYMENT_LINK_OR_INITIATE_CHECKOUT`;
	}

	const handleFormSubmit = (e) => {
		e.preventDefault()
		const amount = e.target.amount.value
		if (amount && parseFloat(amount) > 0) {
			handleDonation(parseFloat(amount))
		} else {
			toast({
				title: "Invalid Amount",
				description: "Please enter a valid donation amount.",
				variant: "destructive",
			})
		}
	}

	return (
		<div className="bg-gradient-to-br from-brand-blue-light via-brand-background to-brand-gold-light dark:from-slate-800 dark:via-slate-900 dark:to-brand-blue-dark py-12 md:py-20">
			<div className="container mx-auto px-6">
				<motion.div
					initial={{ opacity: 0, y: -30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.7 }}
					className="text-center mb-12 md:mb-16"
				>
					<Gift className="mx-auto h-16 w-16 text-brand-gold mb-4" />
					<h1 className="text-4xl md:text-5xl font-bold text-brand-blue-dark dark:text-white mb-4">
						Support Our Mission
					</h1>
					<p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
						Your generous contributions help us continue our work in
						spreading faith, hope, and love. Every gift makes a
						difference.
					</p>
				</motion.div>

				<div className="grid md:grid-cols-2 gap-8 items-start">
					<motion.div
						initial={{ opacity: 0, x: -50 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.6, ease: "easeOut" }}
					>
						<Card className="bg-white dark:bg-slate-800 shadow-xl p-6 md:p-8">
							<CardHeader>
								<CardTitle className="text-3xl text-brand-blue-dark dark:text-brand-gold">
									Make a Donation
								</CardTitle>
								<CardDescription className="text-gray-600 dark:text-gray-400">
									Choose an amount or enter a custom one. Your
									support is deeply appreciated.
								</CardDescription>
							</CardHeader>
							<CardContent>
								<form
									onSubmit={handleFormSubmit}
									className="space-y-6"
								>
									<div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
										{[250, 500, 1000, 2500, 5000].map(
											(amount) => (
												<Button
													key={amount}
													type="button"
													variant="outline"
													className="text-lg py-6 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white dark:border-brand-gold dark:text-brand-gold dark:hover:bg-brand-gold dark:hover:text-brand-blue-dark"
													onClick={() =>
														(document.getElementById(
															"customAmount"
														).value = amount)
													}
												>
													₹{amount}
												</Button>
											)
										)}
										<Button
											type="button"
											variant="outline"
											className="text-lg py-6 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white dark:border-brand-gold dark:text-brand-gold dark:hover:bg-brand-gold dark:hover:text-brand-blue-dark sm:col-span-1 col-span-2"
											onClick={() =>
												document
													.getElementById(
														"customAmount"
													)
													.focus()
											}
										>
											Custom
										</Button>
									</div>

									<div>
										<Label
											htmlFor="customAmount"
											className="text-lg font-medium text-gray-700 dark:text-gray-300"
										>
											Or Enter Custom Amount (₹)
										</Label>
										<Input
											id="customAmount"
											name="amount"
											type="number"
											placeholder="e.g., 75"
											className="mt-2 text-lg p-3 bg-gray-50 dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:ring-brand-gold focus:border-brand-gold"
											min="1"
										/>
									</div>
									<Button
										type="submit"
										size="lg"
										className="w-full text-lg py-3 bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-semibold"
									>
										Donate Now via Razorpay
										<Gift className="ml-2 h-5 w-5" />
									</Button>
									<p className="text-xs text-center text-gray-500 dark:text-gray-400 flex items-center justify-center">
										<ShieldCheck
											size={14}
											className="mr-1 text-green-600"
										/>{" "}
										Secure payment processing by Razorpay.
									</p>
								</form>
							</CardContent>
						</Card>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, x: 50 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{
							duration: 0.6,
							ease: "easeOut",
							delay: 0.2,
						}}
						className="space-y-6 text-gray-700 dark:text-gray-300"
					>
						<h2 className="text-2xl font-semibold text-brand-blue-dark dark:text-brand-gold-light">
							How Your Donation Helps
						</h2>
						<p>Your generosity empowers us to:</p>
						<ul className="list-disc list-inside space-y-2 pl-4 text-lg">
							<li>
								Support local outreach programs and community
								services.
							</li>
							<li>
								Fund global mission initiatives and humanitarian
								aid.
							</li>
							<li>
								Maintain our facilities to provide a welcoming
								space for worship and fellowship.
							</li>
							<li>
								Develop spiritual growth resources and
								educational materials.
							</li>
							<li>
								Provide care and assistance to those in need.
							</li>
						</ul>
						<div className="p-6 bg-brand-blue/10 dark:bg-brand-blue-dark/20 rounded-lg border border-brand-blue/30 dark:border-brand-blue-dark/50">
							<HeartHandshake className="h-10 w-10 text-brand-blue dark:text-brand-gold mb-3" />
							<h3 className="text-xl font-semibold text-brand-blue-dark dark:text-brand-gold-light">
								Become a Partner in Faith
							</h3>
							<p className="mt-2">
								Regular giving allows us to plan effectively and
								sustain our ministries. Consider becoming a
								monthly donor to make an ongoing impact.
							</p>
						</div>
						<p className="text-sm">
							All donations are processed securely. If you have
							any questions or prefer to donate via other means,
							please{" "}
							<a
								href="/contact"
								className="text-brand-blue dark:text-brand-gold-light hover:underline"
							>
								contact us
							</a>
							.
						</p>
					</motion.div>
				</div>
			</div>
		</div>
	)
}

export default DonatePage
