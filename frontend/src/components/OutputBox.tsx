import React from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface OutputBoxProps {
    response: string;
    error: string;
}

const OutputBox: React.FC<OutputBoxProps> = ({ response, error }) => {
    return (
        <div className="w-full">
            {error && (
                <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-2">
                    {error}
                </div>
            )}
            {response && (
                <div className="bg-gray-900 p-4 rounded-lg">
                    <h2 className="text-lg font-semibold text-white mb-2">Response:</h2>
                    <div className="prose prose-sm prose-invert max-w-none break-words prose-pre:bg-black prose-pre:text-green-400 prose-code:before:content-none prose-code:after:content-none">
                        <Markdown remarkPlugins={[remarkGfm]}>{response}</Markdown>
                    </div>
                </div>
            )}
        </div>
    );
};

export default OutputBox;
