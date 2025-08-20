
import React, { useState } from 'react';

const NewsletterSignup: React.FC = () => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you would integrate with a service like Mailchimp or ConvertKit here.
        if(email && email.includes('@')) {
            setSubmitted(true);
        }
    };

    return (
        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Subscribe to the Newsletter</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
                Get the latest posts, tutorials, and tech news delivered straight to your inbox.
            </p>
            {submitted ? (
                <p className="text-green-600 dark:text-green-400 font-semibold">Thank you for subscribing!</p>
            ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                    <label htmlFor="email-address" className="sr-only">Email address</label>
                    <input
                        id="email-address"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary dark:bg-gray-700 dark:text-white"
                        placeholder="Enter your email"
                    />
                    <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-primary hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary transition-colors"
                    >
                        Subscribe
                    </button>
                </form>
            )}
        </div>
    );
};

export default NewsletterSignup;
