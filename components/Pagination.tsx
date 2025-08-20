import React from 'react';

interface PaginationProps {
    postsPerPage: number;
    totalPosts: number;
    paginate: (pageNumber: number) => void;
    currentPage: number;
}

const Pagination: React.FC<PaginationProps> = ({ postsPerPage, totalPosts, paginate, currentPage }) => {
    const pageNumbers = [];
    const totalPages = Math.ceil(totalPosts / postsPerPage);

    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }

    if (totalPages <= 1) {
        return null;
    }
    
    const baseClasses = "px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300";
    const activeClasses = "bg-brand-primary border-brand-primary text-white";
    const hoverClasses = "hover:bg-gray-100 dark:hover:bg-gray-700";

    return (
        <nav className="mt-12 flex justify-center">
            <ul className="inline-flex items-center -space-x-px shadow-sm">
                <li>
                    <button 
                        onClick={() => paginate(currentPage - 1)} 
                        disabled={currentPage === 1}
                        className={`${baseClasses} rounded-l-md disabled:opacity-50 disabled:cursor-not-allowed ${hoverClasses}`}
                    >
                        Prev
                    </button>
                </li>
                {pageNumbers.map(number => (
                    <li key={number}>
                        <button 
                            onClick={() => paginate(number)} 
                            className={`${baseClasses} ${currentPage === number ? activeClasses : hoverClasses}`}
                        >
                            {number}
                        </button>
                    </li>
                ))}
                <li>
                    <button 
                        onClick={() => paginate(currentPage + 1)} 
                        disabled={currentPage === totalPages}
                        className={`${baseClasses} rounded-r-md disabled:opacity-50 disabled:cursor-not-allowed ${hoverClasses}`}
                    >
                        Next
                    </button>
                </li>
            </ul>
        </nav>
    );
};

export default Pagination;
