
import React from 'react';
import { GenerationMethod } from '../types';
import { SparklesIcon } from './icons';

interface GeneratorFormProps {
  keyword: string;
  setKeyword: (keyword: string) => void;
  method: GenerationMethod;
  setMethod: (method: GenerationMethod) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

const GeneratorForm: React.FC<GeneratorFormProps> = ({
  keyword,
  setKeyword,
  method,
  setMethod,
  onSubmit,
  isLoading,
}) => {
  return (
    <form onSubmit={onSubmit} className="p-4 md:p-8 space-y-6">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-grow">
          <label htmlFor="keyword" className="block mb-2 text-sm font-medium text-gray-300">
            الكلمة المفتاحية أو المجال (مثل: تقنية، أزياء، طعام)
          </label>
          <input
            type="text"
            id="keyword"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block w-full p-3 placeholder-gray-400"
            placeholder="مثال: ذكاء اصطناعي"
            required
            disabled={isLoading}
          />
        </div>
        <div>
          <label htmlFor="method" className="block mb-2 text-sm font-medium text-gray-300">
            طريقة التوليد
          </label>
          <select
            id="method"
            value={method}
            onChange={(e) => setMethod(e.target.value as GenerationMethod)}
            className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block w-full p-3"
            disabled={isLoading}
          >
            <option value={GenerationMethod.TwoWords}>دمج كلمتين</option>
            <option value={GenerationMethod.WordSuffix}>كلمة + لاحقة</option>
          </select>
        </div>
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-2 text-white bg-gradient-to-r from-cyan-500 to-purple-600 hover:bg-gradient-to-l focus:ring-4 focus:outline-none focus:ring-cyan-800 font-medium rounded-lg text-lg px-5 py-3.5 text-center transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ms-1 me-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            جاري التوليد...
          </>
        ) : (
          <>
            <SparklesIcon className="w-6 h-6" />
            ولّد الأسماء الآن
          </>
        )}
      </button>
    </form>
  );
};

export default GeneratorForm;
