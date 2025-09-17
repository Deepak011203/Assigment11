import React from 'react';
const Home = () => {
  return (
    <div className='flex flex-col h-screen justify-center items-center'>
      <img
        src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
        alt="Tech themed"
        className="w-1/2 mb-8 rounded-lg shadow-lg"
      />
      <h1 className='text-center font-semibold text-5xl'>Home</h1>
    </div>
  );
};

export default Home;
