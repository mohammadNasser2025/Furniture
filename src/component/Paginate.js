import React, { useState } from 'react';
import '../Style/Pagination.css'; // Import the CSS for styling
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import Image1 from '../assets/ImageConatct1.avif';
import Image2 from '../assets/ImageContact.avif';
import Image3 from '../assets/furnit2.avif';
import Image4 from '../assets/furnit7.avif';
import Image5 from '../assets/Interior2.avif';
import Image6 from '../assets/furnit2.avif';
import Image7 from '../assets/Interior.avif';
import Image8 from '../assets/furnit10.avif';

const Pagination = () => {
  const images = [
    Image1,
    Image2,
    Image3,
    Image4,
    Image5,
    Image6,
    Image7,
    Image8,
        
  ];

  const itemsPerPage = 4;

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(images.length / itemsPerPage);

  const currentImages = images.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const goToPage = (page) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="pagination-container">

      <div className="image-gallery">
        {currentImages.map((imgUrl, index) => (
          <div className="image-item" key={index}>
            <img src={imgUrl} alt={`Image ${index + 1}`} className='ImgP'/>
            <div className='Detail-Item-Product'>
              <div className='ItemName-Price'>
                <p>Luxury Sofa</p>
                <p>$230</p>
              </div>
              <div className='nombre-Etoiles'>
                  <p><FaStar/>4.9</p>
                  <p>3 Day</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination-buttons">
        <button
          className="pagination-button"
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        {pageNumbers.map((number) => (
          <button
            key={number}
            className={`pagination-button ${currentPage === number ? 'active' : ''}`}
            onClick={() => goToPage(number)}
          >
            {number}
          </button>
        ))}

        <button
          className="pagination-button"
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
