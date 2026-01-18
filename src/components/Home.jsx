import React from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Headphones from '../headphone.png'; // Adjust path if needed
import Smartphone from '../smartphone.png'; // Adjust path if needed
import Laptop  from '../laptop.png';
import {Accessibility, ChevronLeft, ChevronRight } from "lucide-react";
import products from '../data/products'
import '../index.css';
import { Link } from 'react-router-dom';


const Home = ({setIsDropdownOpen, isDropdownOpen}) => {

const smartphones = products.filter((product) => product.category === "smartphones" ) 
const laptops = products.filter((product) => product.category === "laptops" ) 
const accessories = products.filter((product) => product.category === "accessories" )

const allProducts = products;

const getRandomProducts = (arr, count) => {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count); 
};

// Example: pick 6 random products
const randomProducts = getRandomProducts(allProducts, 6);


const CustomNextArrow = (props) => (
  <div
    {...props}
    className="slick-arrow slick-next flex items-center justify-center bg-blue-600 hover:bg-blue-800 rounded-full w-10 h-10 z-10 cursor-pointer"
    style={{
      ...props.style,
      display: "flex",
      right: "20px", // Move arrow closer to image
      top: "50%",
      transform: "translateY(-50%)"
    }}
  >
    <span className="text-black text-2xl"><ChevronRight /></span>
  </div>
);

const CustomPrevArrow = (props) => (
  <div
    {...props}
    className="slick-arrow slick-prev flex items-center justify-center bg-blue-600 hover:bg-blue-800 rounded-full w-10 h-10 z-10 cursor-pointer max-sm"
    style={{
      ...props.style,
      display: "flex",
      left: "20px", // Move arrow closer to image
      top: "50%",
      transform: "translateY(-50%)"
    }}
  >
    <span className="text-black text-2xl"><ChevronLeft /></span>
  </div>
);
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  nextArrow: <CustomNextArrow />,
  prevArrow: <CustomPrevArrow />,
  Accessibility: false
};

const featuredSliderSettings = {
  infinite: false,
  speed: 500,
  slidesToShow: 4, // default for desktop
  slidesToScroll: 1,
  autoplay: false,
  dots: false,
  nextArrow: <CustomNextArrow />,
  prevArrow: <CustomPrevArrow />,
  responsive: [
    {
      breakpoint: 1280, // below xl
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 1024, // below lg
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 768, // below md
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};

  return (
    <div>
      <div className=" w-full bg-white h-auto">

      <div className="shadow-lg slides-cont w-90 h-80 md bg-white m-4 flex justify-between rounded-lg max-sm:flex-col max-sm:h-auto max-sm:items-center max-sm:justify-center border">

        <div className="side-content w-1/2 max-sm:mb-16  max-sm:w-full max-sm:flex max-sm:flex-col max-sm:justify-center max-sm:items-center">
        <h1 className='text-3xl  font-extrabold pl-8 pt-10 max-md:font-bold max-md:w-80 max-sm:w-full max-sm:flex max-sm:flex-col max-sm:justify-center max-sm:items-center'>Experience the Future of Tech</h1>
        <div className="lorem text-lg font-medium w-full max-sm:w-2/3 m-8 max-md:text-base">
          From laptops to smart devices, we bring innovation to your doorstep.
Shop the latest trends in electronics today. 
        </div>
        <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className='border-2 ml-8 bg-blue-800 border-blue-800 rounded-full p-2 text-white text-sm w-2/5 max-md:w-3/4 hover:shadow-lg hover:scale-105 transition duration-100 '>Explore Categories</button>
        </div>
     
<div className='slider w-full md:w-1/2 flex items-center justify-center m-4 -mt-1'>
  <Slider
  {...settings}
  className='w-full max-w-xs h-48 flex items-center'
>
    <div className='flex justify-center items-center h-48 sm:h-56 md:h-64'>
      <img
        className='w-4/5 sm:w-3/4 md:w-[200px] max-h-40 sm:max-h-44 md:max-h-[180px] object-contain mx-auto'
        src="https://www.bhphotovideo.com/images/images2500x2500/jbl_jblt760ncbluam_tune_760nc_noise_canceling_wireless_1640765.jpg"
        alt="Slide 1"
      />
    </div>
    <div className='flex justify-center items-center h-48 sm:h-56 md:h-64'>
      <img
        className='w-4/5 sm:w-3/4 md:w-[200px] max-h-40 sm:max-h-44 md:max-h-[180px] object-contain mx-auto'
        src="https://pim-assets.unbxd.com/images/cc8dcdfa06aa8325038897985e80cf08/1695294506916_APWWS9CS31_1.webp"
        alt="Slide 2"
      />
    </div>
    <div className='flex justify-center items-center h-48 sm:h-56 md:h-64'>
      <img
        className='w-4/5 sm:w-3/4 md:w-[200px] max-h-40 sm:max-h-44 md:max-h-[180px] object-contain mx-auto'
        src="https://files.tecnoblog.net/wp-content/uploads/2025/01/Redmi-Note-14-4G-Azul-oceano.png"
        alt="Slide 3"
      />
    </div>
      <div className='flex justify-center items-center h-48 sm:h-56 md:h-64'>
        <img
          className='w-4/5 sm:w-3/4 md:w-[200px] max-h-40 sm:max-h-44 md:max-h-[180px] object-contain mx-auto'
          src="https://m.media-amazon.com/images/I/41VrQBvpNAL.jpg"
          alt="Slide 4"
      />
    </div>
    <div className='flex justify-center items-center h-48 sm:h-56 md:h-64'>
      <img
        className='w-4/5 sm:w-3/4 md:w-[200px] max-h-40 sm:max-h-44 md:max-h-[180px] object-contain mx-auto'
        src="https://m.media-amazon.com/images/I/71--IQUHVwL._SL1500_.jpg"
        alt="Slide 5"
        />
    </div>
    <div className='flex justify-center items-center h-48 sm:h-56 md:h-64'>
      <img
        className='w-4/5 sm:w-3/4 md:w-[200px] max-h-40 sm:max-h-44 md:max-h-[180px] object-contain mx-auto'
        src="https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1708672193/Croma%20Assets/Communication/Mobiles/Images/261945_0_sawc3n.png?tr=w-480"
        alt="Slide 6"
      />
    </div>
  </Slider>
</div>
      </div>
      
        <h1 className="m-4 mt-8 text-3xl max-md:text-2xl font-extrabold text-center sm:text-left flex justify-center items-center mb-8">
  Explore Our Top Categories
</h1>

<div className="category-boxes grid grid-cols-3 max-sm:grid-cols-1 gap-4 px-2">
  {/* Laptops */}
  <div className="shadow-lg border box bg-white p-4 flex flex-col justify-between mb-4 rounded-lg">
    <div className="flex justify-between items-center">
      <div className="category-box-detail">
        <h1 className="mb-2 text-base sm:text-lg md:text-2xl font-bold">Laptops</h1>
        <span className="mb-2 text-xs sm:text-sm md:text-base font-medium block">
          Work Smarter, Faster.
        </span>
      </div>
      <img
        className="w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 object-contain"
        src={Laptop}
        alt=""
      />
    </div>
    <Link to="/category/laptops">
      <div className="flex justify-center items-center">
        <button className="rounded-full bg-blue-800 border-blue-800 p-2 text-white mt-4 text-xs sm:text-sm w-2/3 hover:shadow-lg hover:scale-105 transition duration-100">
          Shop Now
        </button>
      </div>
    </Link>
  </div>

  {/* Accessories */}
  <div className="shadow-lg border box bg-white p-4 flex flex-col justify-between mb-4 rounded-lg">
    <div className="flex justify-between items-center">
      <div className="category-box-detail">
        <h1 className="mb-2 text-base sm:text-lg md:text-2xl font-bold">Accessories</h1>
        <span className="mb-2 text-xs sm:text-sm md:text-base font-medium block">
          Smart Everyday Essentials.
        </span>
      </div>
      <img
        className="w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 object-contain"
        src={Headphones}
        alt=""
      />
    </div>
    <Link to="/category/accessories">
      <div className="flex justify-center items-center">
        <button className="rounded-full bg-blue-800 border-blue-800 p-2 text-white mt-4 text-xs sm:text-sm w-2/3 hover:shadow-lg hover:scale-105 transition duration-100">
          Shop Now
        </button>
      </div>
    </Link>
  </div>

  {/* Smartphones */}
  <div className="shadow-lg border box bg-white p-4 flex flex-col justify-between mb-4 rounded-lg">
    <div className="flex justify-between items-center">
      <div className="category-box-detail">
        <h1 className="mb-2 text-base sm:text-lg md:text-2xl font-bold">Smartphones</h1>
        <span className="mb-2 text-xs sm:text-sm md:text-base font-medium block">
          Power in your Palm.
        </span>
      </div>
      <img
        className="w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 object-contain"
        src={Smartphone}
        alt=""
      />
    </div>
    <Link to="/category/smartphones">
      <div className="flex justify-center items-center">
        <button className="rounded-full bg-blue-800 border-blue-800 p-2 text-white mt-4 text-xs sm:text-sm w-2/3 hover:shadow-lg hover:scale-105 transition duration-100">
          Shop Now
        </button>
      </div>
    </Link>
  </div>
</div>


      <h2 className="m-4 text-3xl max-md:text-2xl font-extrabold flex justify-center items-center mb-8">Featured Products</h2>
<Slider {...featuredSliderSettings} className="m-4 mb-10">
  {randomProducts.map((product) => (
    <div
      key={product.id}
      className="bg-white shadow-lg border w-full p-4 hover:shadow-lg transition rounded-lg h-72 max-sm:h-60 max-md:h-2/3 flex flex-col justify-between"
    >
      <div className='flex justify-center items-center'>
      <img
        src={product.image}
        alt={product.name}
        className=" h-24 mb-2 sm:h-28 md:h-28 object-contain"
      />
      </div>
      <div className="flex flex-col justify-center items-center">
        <h3 className="text-lg font-semibold">{product.name}</h3>
        <p className="text-blue-800 font-bold">${product.price}</p>
      </div>
      <Link to={`/product/${product.id}`}>
        <div className="flex justify-center items-center">
          <button className='rounded-full bg-blue-800 border-blue-800 p-2 text-white mt-4 text-xs md:text-sm w-2/3 hover:shadow-lg hover:scale-105 transition duration-100'>View Product</button>
        </div>
      </Link>
    </div>
  ))}
</Slider>

    

      </div>
    </div>
  );
}

export default Home;