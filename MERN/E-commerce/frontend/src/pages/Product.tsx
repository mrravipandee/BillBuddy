import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';

const Product: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const { products, currency } = useContext(ShopContext);
  const [productData, setProductData] = useState<any>(null);
  const [image, setImage] = useState<string>('');
  const [size, setSize] = useState<string>('');

  const fetchProductData = async () => {
    const product = products.find((item) => item._id === productId);
    if (product) {
      setProductData(product);
      setImage(product.image[0]);
    }
  };

  useEffect(() => {
    fetchProductData();
  }, [productId]);

  return productData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      {/* Product data */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
        {/* Product images */}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className="flex sm:flex-col overflow-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full">
            {productData.image.map((item: string, index: number) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                key={index}
                className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer'
                alt={`Product ${index}`}
              />
            ))}
          </div>
          <div className="w-full sm:w-[80%]">
            <img src={image} className='w-full h-auto' alt="Selected product" />
          </div>
        </div>
        {/* Product info */}
        <div className="flex-1 ">
          <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
          <div className="flex items-center gap-1 mt-2">
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_dull_icon} alt="" className="w-3 5" />
            <p className='pl-2'>(170)</p>
          </div>
          <div>
            <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
            <p className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>
          </div>
          <div className="flex flex-col gap-4 my-8">
            <p>Select Size:</p>
            <div className='flex gap-2'>
              {
                productData.sizes.map((item, index) => (
                  <button onClick={() => setSize(item)} className={`border py-2 px-4 bg-gray-100 ${item === size ? 'border-orange-500' : ''}`} key={index}>{item}</button>
                ))
              }
            </div>
          </div>
          <button className='bg-black text-white px-8 py-3 text-sm active:text-gray-700'>Add To Cart</button>
          <hr className='mt-8 sm:w-4/5' />
          <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
              <p>100% Original product.</p>
              <p>Cash on delivery is available on this product.</p>
              <p>Easy return and exchange policy within 5 days.</p>
          </div>
        </div>
      </div>
      {/* description and review */}
      <div className="mt-20">
        <div className="flex">
          <b className='border px-5 py-3 text-sm'>Description</b>
          <p className='border px-5 py-3 text-sm'>Reviews (122)</p>
        </div>
        <div className="flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500">
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Maxime dolore sed possimus ab amet fuga, earum accusantium, nesciunt ad impedit porro eveniet nulla nisi blanditiis accusamus aperiam et magni voluptatum!</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum ratione repudiandae culpa molestias eum, dignissimos, pariatur ipsum dolorem illum tempora at autem possimus corrupti quas enim magnam! Error, totam ullam?</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis mollitia ex animi beatae incidunt perferendis ut doloribus quo aut tempora eligendi consequuntur error, dicta aspernatur impedit, quasi veritatis nemo fugit.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi porro explicabo provident iusto. Consequatur odio hic voluptatum quaerat, et facilis atque aperiam placeat voluptate itaque nobis minus voluptates, ut quas?</p>
        </div>
      </div>
      {/* display related products */}
      <div className=''>
        
      </div>
    </div>
  ) : (
    <div className='opacity-0'></div>
  );
};

export default Product;
