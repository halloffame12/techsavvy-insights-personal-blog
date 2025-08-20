import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';
import { useNavigate, Navigate } from 'react-router-dom';
import { Advertisement } from '../types';
import { useToast } from '../ToastContext';

const AdManagementPage: React.FC = () => {
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const { addToast } = useToast();

    const [ads, setAds] = useState<Advertisement[]>([]);
    const [isCreating, setIsCreating] = useState(false);
    const [editingAd, setEditingAd] = useState<Advertisement | null>(null);

    // Form state
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [linkUrl, setLinkUrl] = useState('');
    const [type, setType] = useState<'banner' | 'sidebar' | 'inline'>('banner');
    const [status, setStatus] = useState<'active' | 'inactive' | 'pending'>('pending');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    // Check if user is admin
    if (!currentUser || currentUser.role !== 'admin') {
        return <Navigate to="/" replace />;
    }

    // Load ads from localStorage
    useEffect(() => {
        const storedAds = localStorage.getItem('techsavvy-ads');
        if (storedAds) {
            try {
                setAds(JSON.parse(storedAds));
            } catch (error) {
                console.error('Error loading ads:', error);
            }
        }
    }, []);

    // Save ads to localStorage
    const saveAds = (newAds: Advertisement[]) => {
        setAds(newAds);
        localStorage.setItem('techsavvy-ads', JSON.stringify(newAds));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingAd) {
            // Update existing ad
            const updatedAds = ads.map(ad =>
                ad.id === editingAd.id
                    ? { ...editingAd, title, description, imageUrl, linkUrl, type, status: status as 'active' | 'inactive' | 'pending', startDate, endDate, updatedAt: new Date().toISOString() }
                    : ad
            );
            saveAds(updatedAds);
            addToast('Advertisement updated successfully!', 'success');
            setEditingAd(null);
        } else {
            // Create new ad
            const newAd: Advertisement = {
                id: `ad_${Date.now()}`,
                title,
                description,
                imageUrl,
                linkUrl,
                type,
                status,
                startDate,
                endDate,
                clicks: 0,
                impressions: 0,
                createdBy: currentUser.id,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };

            const updatedAds = [...ads, newAd];
            saveAds(updatedAds);
            addToast('Advertisement created successfully!', 'success');
        }

        // Reset form
        resetForm();
    };

    const resetForm = () => {
        setTitle('');
        setDescription('');
        setImageUrl('');
        setLinkUrl('');
        setType('banner');
        setStatus('pending');
        setStartDate('');
        setEndDate('');
        setIsCreating(false);
        setEditingAd(null);
    };

    const editAd = (ad: Advertisement) => {
        setEditingAd(ad);
        setTitle(ad.title);
        setDescription(ad.description);
        setImageUrl(ad.imageUrl);
        setLinkUrl(ad.linkUrl);
        setType(ad.type);
        setStatus(ad.status);
        setStartDate(ad.startDate);
        setEndDate(ad.endDate);
        setIsCreating(true);
    };

    const deleteAd = (adId: string) => {
        if (window.confirm('Are you sure you want to delete this advertisement?')) {
            const updatedAds = ads.filter(ad => ad.id !== adId);
            saveAds(updatedAds);
            addToast('Advertisement deleted successfully!', 'success');
        }
    };

    const toggleAdStatus = (adId: string) => {
        const updatedAds = ads.map(ad =>
            ad.id === adId
                ? { ...ad, status: (ad.status === 'active' ? 'inactive' : 'active') as 'active' | 'inactive' | 'pending', updatedAt: new Date().toISOString() }
                : ad
        );
        saveAds(updatedAds);
        addToast('Advertisement status updated!', 'success');
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Advertisement Management
                </h1>
                <button
                    onClick={() => setIsCreating(true)}
                    className="bg-brand-primary hover:bg-teal-700 text-white px-6 py-2 rounded-lg transition-colors"
                >
                    Create New Ad
                </button>
            </div>

            {/* Create/Edit Form */}
            {(isCreating || editingAd) && (
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
                    <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                        {editingAd ? 'Edit Advertisement' : 'Create New Advertisement'}
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Title
                                </label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Type
                                </label>
                                <select
                                    value={type}
                                    onChange={(e) => setType(e.target.value as 'banner' | 'sidebar' | 'inline')}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                                >
                                    <option value="banner">Banner</option>
                                    <option value="sidebar">Sidebar</option>
                                    <option value="inline">Inline</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Description
                            </label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                                rows={3}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Image URL
                                </label>
                                <input
                                    type="url"
                                    value={imageUrl}
                                    onChange={(e) => setImageUrl(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Link URL
                                </label>
                                <input
                                    type="url"
                                    value={linkUrl}
                                    onChange={(e) => setLinkUrl(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Status
                                </label>
                                <select
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value as 'active' | 'inactive' | 'pending')}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                                >
                                    <option value="pending">Pending</option>
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Start Date
                                </label>
                                <input
                                    type="date"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    End Date
                                </label>
                                <input
                                    type="date"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
                                    required
                                />
                            </div>
                        </div>

                        <div className="flex justify-end space-x-3 pt-4">
                            <button
                                type="button"
                                onClick={resetForm}
                                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 bg-brand-primary hover:bg-teal-700 text-white rounded-md"
                            >
                                {editingAd ? 'Update Ad' : 'Create Ad'}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Ads List */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                        All Advertisements ({ads.length})
                    </h3>
                </div>

                {ads.length === 0 ? (
                    <div className="p-6 text-center text-gray-500 dark:text-gray-400">
                        No advertisements created yet.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead className="bg-gray-50 dark:bg-gray-700">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        Ad
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        Type
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        Performance
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                {ads.map((ad) => (
                                    <tr key={ad.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <img
                                                    src={ad.imageUrl}
                                                    alt={ad.title}
                                                    className="h-12 w-16 object-cover rounded mr-3"
                                                />
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                                                        {ad.title}
                                                    </div>
                                                    <div className="text-sm text-gray-500 dark:text-gray-400">
                                                        {ad.description.substring(0, 50)}...
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                                {ad.type}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${ad.status === 'active'
                                                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                                : ad.status === 'pending'
                                                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                                                    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                                }`}>
                                                {ad.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                            <div>Clicks: {ad.clicks}</div>
                                            <div>Impressions: {ad.impressions}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={() => editAd(ad)}
                                                    className="text-brand-primary hover:text-teal-700"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => toggleAdStatus(ad.id)}
                                                    className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                                                >
                                                    {ad.status === 'active' ? 'Deactivate' : 'Activate'}
                                                </button>
                                                <button
                                                    onClick={() => deleteAd(ad.id)}
                                                    className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdManagementPage;
