import React from 'react';
import Navbar from '../components/home/Navbar';
import Hero from '../components/home/Hero';
import Brands from '../components/home/Brands';
import NewArrivals from '../components/home/NewArrivals';
import TopSelling from '../components/home/TopSelling';
import BrowseStyle from '../components/home/BrowseStyle';
import Testimonials from '../components/home/Testimonials';
import Newsletter from '../components/home/Newsletter';
import Footer from '../components/home/Footer';

const Homepage = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <Hero />
      <Brands />
      <NewArrivals />
      <TopSelling />
      <BrowseStyle />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Homepage;