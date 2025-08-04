import React, { useEffect } from 'react'
import useConversation from './../../zustand/useConversation';
import MessageInput from './MessageInput';
import Messages from './Messages';
import { TiMessages } from "react-icons/ti";
import { useAuthContext } from '../../context/AuthContext';

const MessageContainer = () => { 
  const {selectedConversation, setSelectedConversation} = useConversation();

  useEffect(() => {
    
    // cleanup function (unmounts)
    return () => setSelectedConversation(null);
  },[setSelectedConversation])
  return ( 
    <div className='md:min-w-[450px] flex flex-col'> 
      {!selectedConversation ? (
        <NoChatSelected />
      ) : (
        <>
          {/* Header */}
          <div className='bg-slate-500 px-4 py-3 mb-2'>
            <span className='label-text text-gray-300'>To:</span> <span className='text-gray-900 font-bold'>{selectedConversation.fullName}</span>
          </div>
          <Messages />
          <MessageInput />
        </>
      )}
    </div>
  )
}

export default MessageContainer

const NoChatSelected = () => {
  const { authUser } = useAuthContext();

  const getGenderEmoji = (gender) => {
    if (gender === "male") return "👦";
    if (gender === "female") return "👧";
    return "✴️"; // fallback if gender is not defined
  };

  return (
    <div className="flex flex-col items-center justify-center h-full text-center text-white px-4">
      <p className="text-2xl md:text-3xl font-semibold mb-2">
        Welcome 👋 <span className="capitalize">{authUser?.fullName}</span>{" "}
        <span>{getGenderEmoji(authUser?.gender)}</span>
      </p>
      <p className="text-lg md:text-xl mb-6">Select a chat to start messaging</p>
      <TiMessages className="text-4xl md:text-6xl opacity-80" />
    </div>
  );
};







// STARTER CODE SNIPED

// import React from 'react'
// import MessageInput from './MessageInput'
// import Messages from './Messages'
// import useConversation from './../../zustand/useConversation';

// const MessageContainer = () => {
//   return ( 
//     <div className='md:min-w-[450px] flex flex-col'>
//         <>
//           {/* Header */}
//           <div className='bg-slate-500 px-4 py-3 mb-2'>
//             <span className='label-text'>To:</span> <span className='text-gray-900 font-bold'>John doe</span>
//           </div>
//           <Messages />
//           <MessageInput />
//         </>

//     </div>
//   )
// }

// export default MessageContainer