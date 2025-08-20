import React from 'react';
import { Link } from 'react-router-dom';
import { User } from '../types';
import Badge from './Badge';

interface AuthorLineProps {
    author: User;
    date?: string;
    readingTime?: number;
    large?: boolean;
}

const AuthorLine: React.FC<AuthorLineProps> = ({ author, date, readingTime, large = false }) => {
    const imageSize = large ? 'h-12 w-12' : 'h-10 w-10';

    return (
        <div className="flex items-center">
            <div className="flex-shrink-0">
                <Link to={`/author/${author.slug}`}>
                    <span className="sr-only">{author.name}</span>
                    <img className={`${imageSize} rounded-full object-cover`} src={author.avatarUrl} alt={`Avatar of ${author.name}`} />
                </Link>
            </div>
            <div className="ml-3">
                <p className="text-sm font-medium text-gray-900 dark:text-white flex items-center gap-2">
                    <Link to={`/author/${author.slug}`} className="hover:underline">
                        {author.name}
                    </Link>
                    {author.badges.map(badge => <Badge key={badge} text={badge} />)}
                </p>
                {(date || readingTime) && (
                    <div className="flex space-x-1 text-sm text-gray-500 dark:text-gray-400">
                        {date && <time dateTime={date}>{new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</time>}
                        {date && readingTime && <span aria-hidden="true">&middot;</span>}
                        {readingTime && <span>{readingTime} min read</span>}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AuthorLine;
