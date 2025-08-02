import React from 'react'

const Hero = () => {
  return (
    <div className=' flex justify-center items-center w-full flex-col'>
      <h1 className=' text-7xl font-bold max-w-2xl text-center leading-tight bg-clip-text
       text-transparent tracking-tight bg-gradient-to-b from-neutral-50 to-neutral-500 '>
        Unleash the power of intuitative finance
        </h1>
        <p className='selection:bg-white mx-auto mt-10 text-lg max-w-2xl text-center text-neutral-500'>Say goodbye to the outdated financial tools. Every small business owner, 
            regardless of the background, can now manage their business like a pro. Simple.
             Intuitive. And never boring.
        </p>

        <div className='flex w-full max-w-lg justify-center mt-8'>
            <input type="text" 
            className='border-neutral-600  flex-1 placeholder:text-neutral-500 text-white
             border rounded-xl mr-4 px-4 focus:outline-none focus:ring-1 focus:ring-sky-500 transition 
             duration-200 '
            placeholder='Enter your email'  />

            <button className='px-4 py-2 relative rounded-2xl cursor-pointer border-neutral-700 text-white'>
                <div className='absolute -bottom-px inset-x-0 w-full h-px bg-gradient-to-r 
                from-transparent via-primary to-transparent '></div>
                Join  Waitlist
            </button>
        </div>

    </div>
  )
}

export default Hero
