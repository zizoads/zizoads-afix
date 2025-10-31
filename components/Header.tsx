
import React from 'react';
import { SparklesIcon } from './icons';

const Header: React.FC = () => {
    return (
        <header className="text-center p-6 border-b border-gray-700">
            <div className="flex items-center justify-center gap-4 mb-2">
                <SparklesIcon className="w-10 h-10 text-cyan-400" />
                <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
                    مولد أسماء البراندات
                </h1>
            </div>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                أدخل كلمة مفتاحية، اختر طريقتك، واحصل على أسماء علامات تجارية فريدة مع احتمالية عالية لتوفرها كنطاق .com
            </p>
        </header>
    );
};

export default Header;
