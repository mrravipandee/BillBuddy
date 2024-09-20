import { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Product } from '../context/types';
import Title from './Title';
import ProductItem from './ProductItem';

const LatestCollection = () => {
    const context = useContext(ShopContext);

    if (!context) {
        return <div>Error: Context is undefined.</div>;
    }

    const { products } = context;
    const [latestProducts, setLatestProducts] = useState<Product[]>([]);

    useEffect(() => {
        setLatestProducts(products.slice(0, 10));
    }, [products]);

    return (
        <div className='my-10'>
            <div className='text-center py-8 text-3xl'>
                <Title text1={'Latest'} text2={'Collections'} />
                <p className='w-3/4 m-auto text-sm sm:text-sm md:text-base text-gray-600'>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolor dicta minus provident vel iste odit.
                </p>
            </div>
            {/* Rendering products */}
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
                {
                    latestProducts.map(item => (
                        <ProductItem
                            key={item._id}
                            id={item._id}
                            image={item.image}
                            name={item.name}
                            price={item.price}
                        />
                    ))
                }
            </div>
        </div>
    );
};

export default LatestCollection;
