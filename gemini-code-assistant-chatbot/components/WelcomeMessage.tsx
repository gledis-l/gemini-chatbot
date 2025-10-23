
import React from 'react';
import { BotIcon } from './Icons';

export const WelcomeMessage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center text-gray-400 p-8">
      <BotIcon className="w-16 h-16 mb-4 text-indigo-400" />
      <h1 className="text-3xl font-bold text-gray-200">Gemini Code Assistant</h1>
      <p className="mt-2 max-w-md">
        I can help you with programming questions, generate code snippets, and more.
      </p>
      <p className="mt-4 text-sm">
        For example, try asking: <br />
        <em className="text-gray-300">"Write a Python script to fetch data from an API"</em>
      </p>
    </div>
  );
};
