import React, { useEffect, useState } from 'react';
import { useAuthContext } from '../../context/AuthContext';
import useConversation from '../../zustand/useConversation';
import { extractTime } from '../../utils/extractTime';

const Message = ({ message }) => {
  const { authUser } = useAuthContext();
  const { selectedConversation } = useConversation();

  const fromMe = message.senderId === authUser._id;
  const chatClass = fromMe ? 'chat-end' : 'chat-start';
  const bubbleColor = fromMe ? 'bg-blue-500' : 'bg-gray-700';
  const profilePic = fromMe
    ? authUser.profilePic
    : selectedConversation?.profilePic;

  const formattedTime = extractTime(message.createdAt);

  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (message.shouldShake) {
      setShake(true);
      const timeout = setTimeout(() => setShake(false), 1000); // matches animation duration
      return () => clearTimeout(timeout);
    }
  }, [message.shouldShake, message._id]); // Re-trigger for each new message

  return (
    <div className={`chat ${chatClass}`}>
      <div className='chat-image avatar'>
        <div className='w-10 rounded-full'>
          <img
            src={
              profilePic ||
              'https://img.daisyui.com/images/profile/demo/idiotsandwich@192.webp'
            }
            alt='avatar'
          />
        </div>
      </div>
      <div className={`chat-bubble text-white ${bubbleColor} ${shake ? 'shake' : ''}`}>
        {message.message}
      </div>
      <div className='chat-footer opacity-50 text-xs flex gap-1 items-center text-white'>
        {formattedTime}
      </div>
    </div>
  );
};

export default Message;
