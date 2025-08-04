import React, { useEffect } from 'react';
import Conversation from './Conversation';
import useGetConversations from '../../hooks/useGetConversations';
import { getRandomEmoji } from '../../utils/emojis';
import useConversation from '../../zustand/useConversation';

const Conversations = ()=> {
  const { loading, conversations } = useGetConversations();
  const { selectedConversation, setSelectedConversation } = useConversation();

  // When a conversation is clicked
  const handleSelect = (conversation) => {
    setSelectedConversation(conversation);
    localStorage.setItem('selectedConversationId', conversation._id); // Save to localStorage
  };

  

  return (
    <div className='py-2 flex flex-col overflow-auto'>
      {conversations.map((conversation, idx) => (
        <div
          key={conversation._id || idx}
          onClick={() => handleSelect(conversation)}
          className={`cursor-pointer rounded p-2 hover:bg-sky-500 transition ${
            selectedConversation?._id === conversation._id ? 'bg-sky-500 text-white' : ''
          }`}
        >
          <Conversation 
            conversation={conversation}
            emoji={getRandomEmoji()}
            lastIdx={idx === conversations.length - 1}
          />
        </div>
      ))}
      {loading && <span className='loading loading-spinner mx-auto'></span>}
    </div>
  );
};

export default Conversations;
