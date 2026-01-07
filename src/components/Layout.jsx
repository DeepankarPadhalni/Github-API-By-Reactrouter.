import React from 'react'
import Header from './Header/Header'
import Footer from './Footer/Footer'

// outlet is base in this doesnt change the header and footer.
import { Outlet } from 'react-router'
const Layout = () => {
  return (
   <>
   <Header/>
   <Outlet/>
   <Footer/>
   </>
  )
}

export default Layout