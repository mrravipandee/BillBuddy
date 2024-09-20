import { useEffect, useState, useContext } from 'react';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import { ShopContext } from '../context/ShopContext';
import { Product } from '../context/types';
import ProductItem from '../components/ProductItem';

const Collection: React.FC = () => {
  const context = useContext(ShopContext);

  if (!context) {
    return <div>Error: Context is undefined.</div>;
  }

  const { products, search, showSearch } = context;

  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<string[]>([]);
  const [subCategory, setSubCategory] = useState<string[]>([]);
  const [sortOrder, setSortOrder] = useState<string>('relevant');

  const toggleFilter = () => {
    setShowFilter(!showFilter);
  };

  const toggleCategory = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCategory(prev =>
      prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
    );
  };

  const toggleSubCategory = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSubCategory(prev =>
      prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
    );
  };

  const applyFilter = () => {
    let filteredProducts = products.slice();

    if (showSearch && search) {
      filteredProducts = filteredProducts.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
    }

    if (category.length > 0) {
      filteredProducts = filteredProducts.filter(item => category.includes(item.category));
    }

    if (subCategory.length > 0) {
      filteredProducts = filteredProducts.filter(item => subCategory.includes(item.subCategory));
    }

    if (sortOrder === 'low-high') {
      filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'high-low') {
      filteredProducts.sort((a, b) => b.price - a.price);
    }

    setFilterProducts(filteredProducts);
  };

  useEffect(() => {
    setFilterProducts(products);
  }, [products]);

  useEffect(() => {
    applyFilter();
  }, [category, subCategory, sortOrder, search, showSearch]);

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      {/* Filter Options */}
      <div className='min-w-60'>
        <p
          className='my-2 text-xl flex items-center cursor-pointer gap-2'
          onClick={toggleFilter}
          aria-expanded={showFilter}
        >
          Filter
          <img
            src={assets.dropdown_icon}
            className={`h-3 sm:hidden transition-transform duration-300 ${showFilter ? 'rotate-90' : ''}`}
            alt="Toggle filter options"
          />
        </p>

        {/* Category Filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? 'block' : 'hidden'} sm:block`}>
          <p className="mb-3 text-sm font-medium">Categories</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <label className='flex gap-2'>
              <input type="checkbox" className='w-3' value='Men' onChange={toggleCategory} />Men
            </label>
            <label className='flex gap-2'>
              <input type="checkbox" className='w-3' value='Women' onChange={toggleCategory} />Women
            </label>
            <label className='flex gap-2'>
              <input type="checkbox" className='w-3' value='Kids' onChange={toggleCategory} />Kids
            </label>
          </div>
        </div>

        {/* SubCategory Filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? 'block' : 'hidden'} sm:block`}>
          <p className="mb-3 text-sm font-medium">Type</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <label className='flex gap-2'>
              <input type="checkbox" className='w-3' value='Topwear' onChange={toggleSubCategory} />Topwear
            </label>
            <label className='flex gap-2'>
              <input type="checkbox" className='w-3' value='Bottomwear' onChange={toggleSubCategory} />Bottomwear
            </label>
            <label className='flex gap-2'>
              <input type="checkbox" className='w-3' value='Winterwear' onChange={toggleSubCategory} />Winterwear
            </label>
          </div>
        </div>
      </div>

      {/* Product Listing */}
      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1='All' text2='Collections' />
          {/* Product sort */}
          <select
            className='border-2 border-gray-300 text-sm px-2'
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low - High</option>
            <option value="high-low">Sort by: High - Low</option>
          </select>
        </div>
        {/* Map products */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
          {filterProducts.map((item, index) => (
            <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collection;
