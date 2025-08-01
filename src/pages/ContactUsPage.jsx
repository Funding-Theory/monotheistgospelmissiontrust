import React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Send } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

const ContactUsPage = () => {
	const { toast } = useToast()

	const handleSubmit = (e) => {
		e.preventDefault()
		// Placeholder for form submission logic
		toast({
			title: "Message Sent!",
			description:
				"Thank you for contacting us. We will get back to you shortly.",
		})
		e.target.reset()
	}

	const fadeIn = {
		hidden: { opacity: 0 },
		visible: { opacity: 1, transition: { duration: 0.8 } },
	}

	const slideInLeft = {
		hidden: { opacity: 0, x: -50 },
		visible: {
			opacity: 1,
			x: 0,
			transition: { duration: 0.6, ease: "easeOut" },
		},
	}

	const slideInRight = {
		hidden: { opacity: 0, x: 50 },
		visible: {
			opacity: 1,
			x: 0,
			transition: { duration: 0.6, ease: "easeOut" },
		},
	}

	return (
		<div className="bg-brand-background dark:bg-slate-900 py-12 md:py-20">
			<div className="container mx-auto px-6">
				<motion.div
					initial={{ opacity: 0, y: -30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.7 }}
					className="text-center mb-12 md:mb-16"
				>
					<h1 className="text-4xl md:text-5xl font-bold text-brand-blue-dark dark:text-brand-gold-light mb-4">
						Get In Touch
					</h1>
					<p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
						We'd love to hear from you! Whether you have a question,
						a prayer request, or want to learn more about our
						mission, please reach out.
					</p>
				</motion.div>

				<div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
					<motion.div
						variants={slideInLeft}
						initial="hidden"
						animate="visible"
						className="space-y-8"
					>
						<div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
							<h2 className="text-2xl font-semibold text-brand-blue-dark dark:text-brand-gold mb-6">
								Contact Information
							</h2>
							<div className="space-y-4 text-gray-700 dark:text-gray-300">
								<div className="flex items-start">
									<MapPin className="h-6 w-6 text-brand-blue dark:text-brand-gold mr-3 mt-1 flex-shrink-0" />
									<div>
										<h3 className="font-semibold">
											Our Address
										</h3>
										<p>
											53/A, TM III, Kingsway Camp,
											District: North West, Delhi-110009
										</p>
									</div>
								</div>
								<div className="flex items-start">
									<Mail className="h-6 w-6 text-brand-blue dark:text-brand-gold mr-3 mt-1 flex-shrink-0" />
									<div>
										<h3 className="font-semibold">
											Email Us
										</h3>
										<a
											href="mailto:monotheistgospelmissiontrust@gmail.com"
											className="hover:text-brand-blue dark:hover:text-brand-gold-light transition-colors"
										>
											monotheistgospelmissiontrust@gmail.com
										</a>
									</div>
								</div>
								<div className="flex items-start">
									<Phone className="h-6 w-6 text-brand-blue dark:text-brand-gold mr-3 mt-1 flex-shrink-0" />
									<div>
										<h3 className="font-semibold">
											Call Us
										</h3>
										<a
											href="tel:+12345678900"
											className="hover:text-brand-blue dark:hover:text-brand-gold-light transition-colors"
										>
											+1 (234) 567-8900
										</a>
									</div>
								</div>
							</div>
						</div>

						<div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
							<h2 className="text-2xl font-semibold text-brand-blue-dark dark:text-brand-gold mb-4">
								Find Us On The Map
							</h2>
							<div className="aspect-w-16 aspect-h-9 rounded-md overflow-hidden border-2 border-brand-blue/30 dark:border-brand-gold/30">
								<iframe
									src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.5799674018626!2d77.1974896!3d28.7022088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfdf9cdfdfc59%3A0xeebd1b969e3180b7!2sBAPTIST%20TRINITY%20CHURCH!5e0!3m2!1sen!2sin!4v1746816219469!5m2!1sen!2sin"
									width="600"
									height="450"
									style={{ border: 0 }}
									allowFullScreen
									loading="lazy"
									referrerPolicy="no-referrer-when-downgrade"
									title="Google Map Location"
								></iframe>
							</div>
						</div>
					</motion.div>

					<motion.div
						variants={slideInRight}
						initial="hidden"
						animate="visible"
						className="bg-white dark:bg-slate-800 p-6 md:p-8 rounded-lg shadow-lg"
					>
						<h2 className="text-2xl font-semibold text-brand-blue-dark dark:text-brand-gold mb-6">
							Send Us a Message
						</h2>
						<form onSubmit={handleSubmit} className="space-y-6">
							<div>
								<Label
									htmlFor="name"
									className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
								>
									Full Name
								</Label>
								<Input
									type="text"
									name="name"
									id="name"
									required
									className="w-full bg-gray-50 dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:ring-brand-gold focus:border-brand-gold"
								/>
							</div>
							<div>
								<Label
									htmlFor="email"
									className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
								>
									Email Address
								</Label>
								<Input
									type="email"
									name="email"
									id="email"
									required
									className="w-full bg-gray-50 dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:ring-brand-gold focus:border-brand-gold"
								/>
							</div>
							<div>
								<Label
									htmlFor="subject"
									className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
								>
									Subject
								</Label>
								<Input
									type="text"
									name="subject"
									id="subject"
									required
									className="w-full bg-gray-50 dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:ring-brand-gold focus:border-brand-gold"
								/>
							</div>
							<div>
								<Label
									htmlFor="message"
									className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
								>
									Message
								</Label>
								<Textarea
									name="message"
									id="message"
									rows={5}
									required
									className="w-full bg-gray-50 dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:ring-brand-gold focus:border-brand-gold"
								/>
							</div>
							<div>
								<Button
									type="submit"
									className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-semibold py-3 text-lg"
								>
									Send Message{" "}
									<Send className="ml-2 h-5 w-5" />
								</Button>
							</div>
						</form>
					</motion.div>
				</div>
			</div>
		</div>
	)
}

export default ContactUsPage
