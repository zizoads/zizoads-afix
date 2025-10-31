
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import GeneratorForm from './components/GeneratorForm';
import ResultsDisplay from './components/ResultsDisplay';
import { GenerationMethod } from './types';
import { generateBrandNames } from './services/geminiService';

const App: React.FC = () => {
    const [keyword, setKeyword] = useState<string>('');
    const [method, setMethod] = useState<GenerationMethod>(GenerationMethod.TwoWords);
    const [generatedNames, setGeneratedNames] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        if (!keyword.trim()) {
            setError("الرجاء إدخال كلمة مفتاحية.");
            return;
        }

        setIsLoading(true);
        setError(null);
        setGeneratedNames([]);

        try {
            const names = await generateBrandNames(keyword, method);
            setGeneratedNames(names);
        } catch (err: any) {
            setError(err.message || "حدث خطأ غير متوقع.");
        } finally {
            setIsLoading(false);
        }
    }, [keyword, method]);

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <main className="container mx-auto max-w-5xl px-4">
                <Header />
                <div className="bg-gray-800/50 rounded-xl shadow-2xl shadow-black/20 border border-gray-700 mt-[-2rem] mb-8 backdrop-blur-sm">
                    <GeneratorForm
                        keyword={keyword}
                        setKeyword={setKeyword}
                        method={method}
                        setMethod={setMethod}
                        onSubmit={handleSubmit}
                        isLoading={isLoading}
                    />
                    <div className="border-t border-gray-700">
                        <ResultsDisplay 
                            names={generatedNames} 
                            isLoading={isLoading} 
                            error={error}
                        />
                    </div>
                </div>
                 <footer className="text-center py-6 text-sm text-gray-500">
                    <p>تم التطوير بواسطة مهندس React خبير باستخدام Gemini API</p>
                </footer>
            </main>
        </div>
    );
};

export default App;
