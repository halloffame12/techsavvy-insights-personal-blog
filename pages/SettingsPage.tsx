import React, { useState } from 'react';
import { useAuth } from '../AuthContext';
import { useNavigate, Navigate } from 'react-router-dom';

const SettingsPage: React.FC = () => {
    const { currentUser, updateUserProfile } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState(currentUser?.name || '');
    const [avatarUrl, setAvatarUrl] = useState(currentUser?.avatarUrl || '');
    const [bio, setBio] = useState(currentUser?.bio || '');
    const [twitter, setTwitter] = useState(currentUser?.social?.twitter || '');
    const [linkedin, setLinkedin] = useState(currentUser?.social?.linkedin || '');

    if (!currentUser) {
        return <Navigate to="/login" replace />;
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateUserProfile({
            name,
            avatarUrl,
            bio,
            social: {
                twitter,
                linkedin
            }
        });
        navigate(`/author/${currentUser.slug}`);
    };

    const formRowClasses = "mb-6";
    const labelClasses = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";
    const inputClasses = "w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary dark:bg-gray-800 dark:text-white";


    return (
        <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
                    Account Settings
                </h1>
                <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
                    Update your profile information.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                <div className={formRowClasses}>
                    <label htmlFor="name" className={labelClasses}>Username</label>
                    <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={inputClasses}
                        required
                    />
                </div>
                <div className={formRowClasses}>
                    <label htmlFor="avatarUrl" className={labelClasses}>Avatar URL</label>
                    <input
                        id="avatarUrl"
                        type="url"
                        value={avatarUrl}
                        onChange={(e) => setAvatarUrl(e.target.value)}
                        className={inputClasses}
                    />
                </div>
                <div className={formRowClasses}>
                    <label htmlFor="bio" className={labelClasses}>Bio</label>
                    <textarea
                        id="bio"
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        className={`${inputClasses} min-h-[100px]`}
                        required
                    />
                </div>

                <div className={formRowClasses}>
                    <label htmlFor="twitter" className={labelClasses}>Twitter/X Profile URL</label>
                    <input
                        id="twitter"
                        type="url"
                        placeholder="https://x.com/yourusername"
                        value={twitter}
                        onChange={(e) => setTwitter(e.target.value)}
                        className={inputClasses}
                    />
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Your X (Twitter) profile URL
                    </p>
                </div>

                <div className={formRowClasses}>
                    <label htmlFor="linkedin" className={labelClasses}>LinkedIn Profile URL</label>
                    <input
                        id="linkedin"
                        type="url"
                        placeholder="https://www.linkedin.com/in/yourusername"
                        value={linkedin}
                        onChange={(e) => setLinkedin(e.target.value)}
                        className={inputClasses}
                    />
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Your LinkedIn profile URL
                    </p>
                </div>

                <div className="flex justify-end pt-4 border-t border-gray-200 dark:border-gray-700">
                    <button
                        type="submit"
                        className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-primary hover:bg-teal-700"
                    >
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    );
};

export default SettingsPage;
