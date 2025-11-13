import React from 'react'
import SecondaryNavbar from './SecondaryNavbar' ;
import HomeSlider from './HomeSlider';
import SaleProducts from './SaleProducts';
import Categories from './Categories';
import FeatureGrid from './FeatureGrid';


function HomePage() {
  return (
    <>
      <SecondaryNavbar/>
      <HomeSlider />
      <Categories />
      <SaleProducts />
      <FeatureGrid />
    </>
  )
}

export default HomePage
