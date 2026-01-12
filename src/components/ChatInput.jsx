import { useState } from 'react';
import { Chatbot } from 'supersimpledev';
import LoadingSpinnerGif from '../assets/loading-spinner.gif';
import './ChatInput.css';

export function ChatInput({ chatMessages, setChatMessages }) {
    const [isLoading, setIsLoading] = useState(false);
    const [inputText, setInputText] = useState('');

    function saveInputText(event) {
        setInputText(event.target.value);
    }

    async function sendMessage() {
        // We can put this at the top of the function or
        // after the first setChatMessages(). Both work.
        setInputText('');

        const newChatMessages = [
            ...chatMessages,
            {
                message: inputText,
                sender: 'user',
                id: crypto.randomUUID()
            }
        ];

        //setChatMessages(newChatMessages);
        setChatMessages([
            ...newChatMessages,
            // This creates a temporary Loading... message.
            // Because we don't save this message in newChatMessages,
            // it will be remove later, when we add the response.
            {
                message: <img src={LoadingSpinnerGif} className="loading-spinner" />,
                sender: 'robot',
                id: crypto.randomUUID()
            }
        ]);

        setIsLoading(true);

        const response = await Chatbot.getResponseAsync(inputText);
        setChatMessages([
            ...newChatMessages,
            {
                message: response,
                sender: 'robot',
                id: crypto.randomUUID()
            }
        ]);
        setIsLoading(false);

        setInputText('');
    }

    function handleKeyDown(event) {
        if (event.key === 'Enter') {
            sendMessage();
        }
        else if (event.key === 'Escape') {
            setInputText('');
        }
    }

    return (
        <div className="chat-input-container">
            <input
                className="chat-input"
                disabled={isLoading}
                placeholder="Send a message to Chatbot"
                size="30"
                onChange={saveInputText}
                value={inputText}
                onKeyDown={handleKeyDown}
            />
            <button
                className="send-button"
                onClick={sendMessage}
            >Send</button>
        </div>
    );
}