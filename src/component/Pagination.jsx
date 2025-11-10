

import React from 'react';

const Pagination = ({ totalPosts, postPerPage, currentPage, setCurrentPage }) => {
  const totalPages = Math.ceil(totalPosts / postPerPage);
  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div className="flex items-center justify-center space-x-2 mt-4">
      <button
        onClick={handlePrev}
        disabled={currentPage === 1}
        className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
      >
        Prev
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => setCurrentPage(page)}
          className={`px-3 py-1 rounded hover:bg-gray-300 ${
            page === currentPage ? 'bg-black text-white font-bold' : 'bg-gray-200'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;



// import React from 'react';

// const Pagination = ({totalPosts, postPerPage, setCurrentPage}) => {
//   let pages = [];

//   for (let i  = 1; i <= Math.ceil(totalPosts / postPerPage); i++) {
//     pages.push(i);
//   }

//   return (
//     <div className='pagination'>
//       {pages.map((page, index) => {
//         return <button key={index} onClick={() => setCurrentPage(page)}>{page}</button>;
//       })}

//     </div>
//   );
// };

// export default Pagination;
