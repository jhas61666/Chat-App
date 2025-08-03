import React from 'react'
import { useSocketContext } from './../context/SocletContext';
import useConversation from './../zustand/useConversation';
import { useEffect } from 'react';

import notificationSound from "../assets/sounds/sound.mp3"

const useListenMessages = () => {
  const {socket} = useSocketContext();
  const {messages,setMessages} = useConversation();

  useEffect(() => {
    socket?.on("newMessage", (newMessage) => {
        newMessage.shouldShake = true;
        const sound = new Audio(notificationSound);
        sound.play();
        setMessages([...messages, newMessage]);
    });

    return () => socket?.off("newMessages");
  },[socket, setMessages, messages]);
};

export default useListenMessages