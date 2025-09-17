// import React from 'react'

// const Products = () => {
//   return (
//     <div>

//      <div className='flex  h-screen justify-center items-center'>
//          <h1 className='text-4xl font-semibold'>Products</h1> 
//      </div>
//     </div>
//   )
// }

// export default Products
import React from 'react';

const Products = () => {
  return (
    <div className='flex flex-col h-screen justify-center items-center'>
      <img
        src="https://images.unsplash.com/photo-1606813902774-044a5c89b4b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        alt="Products"
        className="w-1/2 mb-8 rounded-lg shadow-lg"
      />
      <h1 className='text-4xl font-semibold'>Products</h1>
    </div>
  );
};

export default Products;
