import React from 'react'
import { IoSearch } from "react-icons/io5";

const SearchInput = () => {
  return (
    <form className='flex items-center gap-2 mt-1 ml-1'>
        <input type="text" placeholder='Search...' className='input input-bordered rounded-full' />
        <button type='submit' className='btn btn-circle bg-sky-500 text-white mr-1'>
            <IoSearch className='w-6 h-6 outline-none' />
        </button>
    </form>
  )
}

export default SearchInput








//STARTER CODE SNIPPET

// import React from 'react'
// import { IoSearch } from "react-icons/io5";

// const SearchInput = () => {
//   return (
//     <form className='flex items-center gap-2 mt-1 ml-1'>
//         <input type="text" placeholder='Search...' className='input input-bordered rounded-full' />
//         <button type='submit' className='btn btn-circle bg-sky-500 text-white mr-1'>
//             <IoSearch className='w-6 h-6 outline-none' />
//         </button>
//     </form>
//   )
// }

// export default SearchInput