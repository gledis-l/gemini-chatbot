import React from 'react';
import { ChatMessage as ChatMessageType } from '../types';
import { BotIcon, UserIcon } from './Icons';
import { CodeBlock } from './CodeBlock';

interface ChatMessageProps {
  message: ChatMessageType;
}

const renderMessageContent = (text: string) => {
    const parts = text.split(/(```[\s\S]*?```)/g);

    return parts.map((part, index) => {
        if (part.startsWith('```')) {
            const codeBlock = part.replace(/```(python|javascript|html|css|typescript|bash|sh|json)?\n?/, '').replace(/```$/, '');
            return <CodeBlock key={index} code={codeBlock} />;
        }
        
        const boldedParts = part.split(/(\*\*.*?\*\*)/g).map((subPart, subIndex) => {
            if (subPart.startsWith('**') && subPart.endsWith('**')) {
                return <strong key={subIndex}>{subPart.slice(2, -2)}</strong>;
            }
            return subPart;
        });

        return <div key={index} className="whitespace-pre-wrap">{boldedParts}</div>;
    });
};


export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isModel = message.role === 'model';

  return (
    <div className={`flex items-start gap-4 ${isModel ? '' : 'justify-end'}`}>
      {isModel && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center">
          <BotIcon className="w-5 h-5 text-white" />
        </div>
      )}
      <div
        className={`max-w-xl p-4 rounded-xl ${
          isModel
            ? 'bg-gray-700 text-gray-200 rounded-tl-none'
            : 'bg-blue-600 text-white rounded-br-none'
        }`}
      >
        <div className="prose prose-invert max-w-none text-gray-200">
           {/* Added a loading indicator for model responses while they are being generated. */}
           {isModel && !message.text ? (
             <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-75"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-150"></div>
             </div>
           ) : renderMessageContent(message.text)}
        </div>
      </div>
       {!isModel && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center">
          <UserIcon className="w-5 h-5 text-white" />
        </div>
      )}
    </div>
  );
};
