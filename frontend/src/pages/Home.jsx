import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Hero from '../components/Layout/Hero'
import GenderCollectionSection from '../components/Products/GenderCollectionSection'
import NewArrivals from '../components/Products/NewArrivals'
import ProductDetails from '../components/Products/ProductDetails'
import ProductGrid from '../components/Products/ProductGrid'
import FeaturedCollection from '../components/Products/FeaturedCollection'
import FeaturesSection from '../components/Products/FeaturesSection'
import { fetchProductsByFilters } from '../redux/slices/productsSlice'
import axios from 'axios'

const Home = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);
  const [bestSellerProducts, setBestSellerProducts] = useState(null);

  useEffect(() => {
    // Fetch products for women's bottom wear
    dispatch(fetchProductsByFilters({
      gender: "Women",
      category: "Bottom Wear",
      limit: 8
    }));

    // Fetch best seller products
    const fetchBestSeller = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/products/best-seller`);
        setBestSellerProducts(res.data);
      } catch (error) {
        console.error("Error fetching best seller products:", error);
      }
    };
    fetchBestSeller();
  }, [dispatch]);

  return (
    <div>
        <Hero/>
        <GenderCollectionSection/>
        <NewArrivals/>

        <h2 className="text-3xl text-center font-bold mb-4">Best Seller</h2>

        {bestSellerProducts ? <ProductDetails productId={bestSellerProducts._id} /> : <p className="text-center">Loading best seller product...</p>}

        <div className='container mx-auto'>
          <h2 className="text-3xl text-center font-bold mb-4">
            Top Wears for Women
          </h2>
          <ProductGrid products={products} loading={loading} error={error} />
        </div>

        <FeaturedCollection/>

        <FeaturesSection/>
    </div>
  )
}

export default Home