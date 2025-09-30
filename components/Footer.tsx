
import React from 'react';

export const Footer: React.FC = () => (
    <footer className="bg-white mt-auto py-6 border-t">
        <div className="container mx-auto text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} Recipe Genie. Powered by Gemini.</p>
        </div>
    </footer>
);
