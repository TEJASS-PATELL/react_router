import React from 'react'
import Footer from './Footer'
import Header from './Header'
import { Outlet, useNavigation } from 'react-router-dom'
import Loading from './Loading';

function Applayout() {

  const navigation = useNavigation();
  console.log(navigation);

  if(navigation.state === "loading") return <Loading/>
  return (
    <>
    <Header/>
    <Outlet/>
    {/* An outlet is used to render child routes. It's a placeholder component that renders the matched child route's component when using nested routes. */}
    <Footer/>
    </>
  )
}

export default Applayout