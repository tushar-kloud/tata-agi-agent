import type React from 'react';
import { useState, useRef, useEffect, useCallback } from 'react';
import type { Message } from '../../services/chatServices';
import { sendMessageToAPI } from '../../services/chatServices';

interface ChatWindowProps {
    isOpen: boolean;
    onClose: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ isOpen, onClose }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = useCallback(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [scrollToBottom]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        const userMessage: Message = {
            text: inputText,
            isUser: true,
            timestamp: new Date(),
        };
        setMessages(prev => [...prev, userMessage]);
        setInputText('');
        setIsLoading(true);

        const assistantMessage = await sendMessageToAPI(inputText);
        setMessages(prev => [...prev, assistantMessage]);
        setIsLoading(false);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 w-full max-w-xs sm:max-w-sm h-[80vh] sm:h-[500px] bg-white rounded-lg shadow-lg border border-gray-200 z-50">
            <div className="flex justify-between items-center p-4 border-b border-gray-200">
                <h3 className="font-semibold text-center w-full">TATA AIG Product Assistant</h3>
                <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <div className="flex flex-col h-[calc(100%-64px)]">
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.length === 0 && !isLoading && (
                        <div className="flex flex-col items-center justify-center text-center py-8">
                            <img
                                src="/images/logo.png"
                                alt="TATA AIG Logo"
                                className="h-20 opacity-75 p-2"
                            />
                            <p className="mt-4">Welcome to the TATA AIG Product Assistant!</p>
                            <p className="p-1 text-gray-500 text-sm">
                                Here to assist with TATA AIG insurance.
                            </p>
                        </div>
                    )}
                    {messages.map((message, index) => (
                        <div
                            key={message.timestamp.toISOString()}
                            className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-[80%] rounded-lg p-3 ${message.isUser
                                    ? 'bg-[#224473] text-white'
                                    : 'bg-gray-100 text-gray-800'
                                    }`}
                                style={{
                                    borderRadius: message.isUser
                                        ? '15px 15px 0 15px'
                                        : '15px 15px 15px 0',
                                }}
                            >
                                {message.text}
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                            <div
                                className="max-w-[80%] rounded-lg p-3 bg-gray-100 text-gray-800 flex items-center space-x-2"
                                style={{ borderRadius: '15px 15px 15px 0' }}
                            >
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-400" />
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <form onSubmit={handleSubmit} className="border-t border-gray-200 p-4">
                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder="Type your message..."
                            className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:border-blue-500"
                        />
                        <button
                            type="submit"
                            className="bg-[#224473] text-white px-4 py-2 rounded-full hover:bg-[#224473]-600 transition-colors"
                        >
                            Send
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ChatWindow;