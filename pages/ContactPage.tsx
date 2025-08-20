import React from 'react';
import { User } from '../types';

interface ContactPageProps {
  users: User[];
}

const ContactPage: React.FC<ContactPageProps> = ({ users }) => {
  const author = users[0]; // Use primary author for contact links

  if (!author) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
          Get In Touch
        </h1>
        <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
          Have a question, suggestion, or partnership inquiry? We'd love to hear from you.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
        {/* Contact Information */}
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-brand-primary dark:text-brand-secondary">Contact Information</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              For general inquiries, please reach out via email. For collaborations or urgent matters, please mention it in the subject line.
            </p>
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                <a href="mailto:contact@techsavvy.dev" className="text-gray-700 dark:text-gray-300 hover:underline">contact@techsavvy.dev</a>
              </div>
            </div>
          </div>
           <div>
            <h3 className="text-lg font-semibold text-brand-primary dark:text-brand-secondary">Follow on Social Media</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Stay up to date with the latest posts and announcements by following us on social media.
            </p>
            <div className="mt-4 flex space-x-4">
              <a href={author.social.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-brand-primary dark:hover:text-brand-secondary">
                  <span className="sr-only">Twitter</span>
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
              </a>
              <a href={author.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-brand-primary dark:hover:text-brand-secondary">
                  <span className="sr-only">LinkedIn</span>
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd"/></svg>
              </a>
          </div>
          </div>
        </div>

        {/* Contact Form Placeholder */}
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-brand-primary dark:text-brand-secondary">Send a Message</h3>
            <p className="text-gray-600 dark:text-gray-400">
                (This is a placeholder. In a real app, this would be a working form.)
            </p>
            <form>
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                    <input type="text" id="name" className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm dark:bg-gray-700 disabled:opacity-50" disabled />
                </div>
                 <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                    <input type="email" id="email" className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm dark:bg-gray-700 disabled:opacity-50" disabled />
                </div>
                 <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                    <textarea id="message" rows={4} className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm dark:bg-gray-700 disabled:opacity-50" disabled></textarea>
                </div>
                <button type="button" className="mt-4 w-full rounded-md bg-brand-primary px-4 py-2 text-white font-semibold hover:bg-teal-700 disabled:bg-gray-400 disabled:cursor-not-allowed" disabled>Send</button>
            </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;