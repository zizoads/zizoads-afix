
import React from 'react';
import { ExternalLinkIcon, LoadingSpinner } from './icons';

interface ResultsDisplayProps {
  names: string[];
  isLoading: boolean;
  error: string | null;
}

const ResultItem: React.FC<{ name: string }> = ({ name }) => {
    const domainCheckUrl = `https://www.godaddy.com/domainsearch/find?checkAvail=1&domainToCheck=${name.toLowerCase()}.com`;

    return (
        <div className="bg-gray-800 p-4 rounded-lg flex justify-between items-center transition-transform duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/20">
            <span className="font-semibold text-lg text-gray-100">{name}</span>
            <a
                href={domainCheckUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
            >
                تحقق من النطاق .com
                <ExternalLinkIcon />
            </a>
        </div>
    );
};


const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ names, isLoading, error }) => {
    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center p-10">
                <LoadingSpinner />
                <p className="mt-4 text-gray-400">نبحث عن أسماء إبداعية لك...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center p-10">
                <p className="text-red-400 bg-red-900/30 p-4 rounded-lg">{error}</p>
            </div>
        );
    }

    if (names.length === 0) {
        return (
            <div className="text-center p-10">
                <p className="text-gray-500">النتائج ستظهر هنا. ابدأ بتوليد بعض الأسماء!</p>
            </div>
        );
    }

    return (
        <div className="p-4 md:p-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-200">الأسماء المقترحة:</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {names.map((name, index) => (
                    <ResultItem key={`${name}-${index}`} name={name} />
                ))}
            </div>
        </div>
    );
};

export default ResultsDisplay;
