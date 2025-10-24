import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Header from '../shared/Header';
import BottomNav from '../shared/BottomNav';
import styles from './AIChat.module.css';

// Simulated AI responses
const getAIResponse = (question, vehicle) => {
  const responses = {
    default: `I understand you're asking about "${question}". As an AI assistant for your ${vehicle?.year} ${vehicle?.make} ${vehicle?.model}, I'm here to help! Could you provide more details about the specific issue you're experiencing?`,
    brake: `For brake issues on your ${vehicle?.year} ${vehicle?.make} ${vehicle?.model}, I'd recommend:\n\n1. Check your brake fluid level\n2. Inspect brake pads for wear\n3. Listen for unusual noises when braking\n4. Check if the brake pedal feels spongy\n\nWould you like more specific information about any of these steps?`,
    oil: `For oil changes on your ${vehicle?.year} ${vehicle?.make} ${vehicle?.model}:\n\n- Recommended interval: Every 5,000-7,500 miles (or 6 months)\n- Oil type: Typically 5W-30 or 0W-20 (check your owner's manual)\n- Oil capacity: Usually 4-6 quarts\n\nWould you like step-by-step instructions for changing your oil?`,
    tire: `Regarding tire pressure for your ${vehicle?.year} ${vehicle?.make} ${vehicle?.model}:\n\n- Check the sticker on your driver's door jamb for the recommended PSI\n- Typical range: 32-35 PSI for most vehicles\n- Check pressure when tires are cold\n- Rotate tires every 5,000-7,500 miles\n\nIs there a specific tire concern I can help with?`,
    light: `Dashboard warning lights can indicate various issues. For your ${vehicle?.year} ${vehicle?.make} ${vehicle?.model}:\n\n- Check Engine Light: Could be emissions, sensor, or engine issues\n- Oil Light: Low oil pressure - check immediately\n- Battery Light: Charging system problem\n- Brake Light: Brake system issue or parking brake on\n\nWhich specific warning light are you seeing?`
  };

  const lowerQuestion = question.toLowerCase();
  if (lowerQuestion.includes('brake') || lowerQuestion.includes('squeal')) {
    return responses.brake;
  } else if (lowerQuestion.includes('oil')) {
    return responses.oil;
  } else if (lowerQuestion.includes('tire') || lowerQuestion.includes('pressure')) {
    return responses.tire;
  } else if (lowerQuestion.includes('light') || lowerQuestion.includes('warning')) {
    return responses.light;
  }
  
  return responses.default;
};

function AIChat() {
  const location = useLocation();
  const { currentVehicle, addChatMessage } = useApp();
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const initialQuestionProcessed = useRef(false);

  const suggestedQuestions = [
    "What's the recommended tire pressure?",
    "How often should I change my oil?",
    "What does the check engine light mean?",
    "When should I replace my brake pads?",
    "How do I check my battery?"
  ];

  useEffect(() => {
    // Initialize with welcome message
    if (messages.length === 0) {
      const welcomeMessage = {
        role: 'ai',
        content: `Hello! How can I help you with your ${currentVehicle?.year} ${currentVehicle?.make} ${currentVehicle?.model} today?`,
        timestamp: Date.now()
      };
      setMessages([welcomeMessage]);
    }

    // Check if there's an initial question from navigation
    if (location.state?.initialQuestion && !initialQuestionProcessed.current) {
      initialQuestionProcessed.current = true;
      setTimeout(() => handleSendMessage(location.state.initialQuestion), 500);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (messageText = inputValue) => {
    if (!messageText.trim()) return;

    // Add user message
    const userMessage = {
      role: 'user',
      content: messageText,
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, userMessage]);
    addChatMessage(userMessage);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Add AI response
    const aiResponse = {
      role: 'ai',
      content: getAIResponse(messageText, currentVehicle),
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, aiResponse]);
    addChatMessage(aiResponse);
    setIsTyping(false);
  };

  const handleSuggestedQuestion = (question) => {
    handleSendMessage(question);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSendMessage();
  };

  return (
    <div className={styles.container}>
      <Header title="AutoPilot AI" />
      
      <main className={styles.main}>
        <div className={styles.chatContainer}>
          <div className={styles.messagesArea}>
            {messages.map((message, index) => (
              <div
                key={index}
                className={`${styles.message} ${
                  message.role === 'user' ? styles.userMessage : styles.aiMessage
                }`}
              >
                <div className={styles.messageAvatar}>
                  {message.role === 'ai' ? '🤖' : '👤'}
                </div>
                <div className={styles.messageContent}>
                  <div className={styles.messageText}>
                    {message.content.split('\n').map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        {i < message.content.split('\n').length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className={`${styles.message} ${styles.aiMessage}`}>
                <div className={styles.messageAvatar}>🤖</div>
                <div className={styles.messageContent}>
                  <div className={styles.typingIndicator}>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className={styles.suggestedQuestions}>
              <p className={styles.suggestedTitle}>Suggested questions:</p>
              <div className={styles.suggestedButtons}>
                {suggestedQuestions.map((question, index) => (
                  <button
                    key={index}
                    className={styles.suggestedButton}
                    onClick={() => handleSuggestedQuestion(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className={styles.inputForm}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your question..."
            className={styles.input}
            disabled={isTyping}
          />
          <button
            type="submit"
            className={styles.sendButton}
            disabled={!inputValue.trim() || isTyping}
          >
            ➤
          </button>
        </form>
      </main>

      <BottomNav />
    </div>
  );
}

export default AIChat;
