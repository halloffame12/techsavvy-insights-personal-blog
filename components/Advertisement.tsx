import React, { useState, useEffect } from 'react';
import { Advertisement as AdType } from '../types';

interface AdvertisementProps {
    type: 'banner' | 'sidebar' | 'inline';
    position?: string;
}

const Advertisement: React.FC<AdvertisementProps> = ({ type, position = 'default' }) => {
    const [ad, setAd] = useState<AdType | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Load ads from localStorage
        const storedAds = localStorage.getItem('techsavvy-ads');
        if (storedAds) {
            try {
                const ads: AdType[] = JSON.parse(storedAds);
                // Find an active ad of the specified type
                const activeAd = ads.find(ad =>
                    ad.type === type &&
                    ad.status === 'active' &&
                    new Date(ad.startDate) <= new Date() &&
                    new Date(ad.endDate) >= new Date()
                );

                if (activeAd) {
                    setAd(activeAd);
                    // Increment impressions
                    incrementImpressions(activeAd.id);
                }
            } catch (error) {
                console.error('Error loading ads:', error);
            }
        }
        setIsLoading(false);
    }, [type]);

    const incrementImpressions = (adId: string) => {
        const storedAds = localStorage.getItem('techsavvy-ads');
        if (storedAds) {
            try {
                const ads: AdType[] = JSON.parse(storedAds);
                const updatedAds = ads.map(ad =>
                    ad.id === adId
                        ? { ...ad, impressions: ad.impressions + 1 }
                        : ad
                );
                localStorage.setItem('techsavvy-ads', JSON.stringify(updatedAds));
            } catch (error) {
                console.error('Error updating impressions:', error);
            }
        }
    };

    const handleAdClick = (ad: AdType) => {
        // Increment clicks
        const storedAds = localStorage.getItem('techsavvy-ads');
        if (storedAds) {
            try {
                const ads: AdType[] = JSON.parse(storedAds);
                const updatedAds = ads.map(a =>
                    a.id === ad.id
                        ? { ...a, clicks: a.clicks + 1 }
                        : a
                );
                localStorage.setItem('techsavvy-ads', JSON.stringify(updatedAds));
            } catch (error) {
                console.error('Error updating clicks:', error);
            }
        }

        // Open ad link in new tab
        window.open(ad.linkUrl, '_blank', 'noopener,noreferrer');
    };

    if (isLoading) {
        return (
            <div className={`bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center ${type === 'banner' ? 'h-24 md:h-32' : 'h-64'
                }`}>
                <div className="animate-pulse text-gray-400">Loading...</div>
            </div>
        );
    }

    if (!ad) {
        return (
            <div className={`bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center ${type === 'banner' ? 'h-24 md:h-32' : 'h-64'
                }`}>
                <div className="text-center">
                    <p className="text-gray-500 dark:text-gray-400 font-bold text-lg">Advertisement</p>
                    <p className="text-gray-400 dark:text-gray-500 text-sm">No active ads</p>
                </div>
            </div>
        );
    }

    return (
        <div
            className={`bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden cursor-pointer transition-transform hover:scale-105 ${type === 'banner' ? 'h-24 md:h-32' : 'h-64'
                }`}
            onClick={() => handleAdClick(ad)}
        >
            <div className="relative h-full">
                <img
                    src={ad.imageUrl}
                    alt={ad.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                    <h3 className="text-white font-semibold text-sm truncate">{ad.title}</h3>
                    <p className="text-white/80 text-xs truncate">{ad.description}</p>
                </div>
                <div className="absolute top-2 right-2">
                    <span className="bg-brand-primary text-white text-xs px-2 py-1 rounded-full">
                        Ad
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Advertisement;
