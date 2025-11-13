import './App.css'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import SignUp from './Components/SignUp'
import SignIn from './Components/SignIn'
import ItemsPage from './Components/ItemsPage'
import ProfileLayout from './Components/Profile/ProfileLayout'
import ErrorPage from './Components/ErrorPage'
import { Route, Routes } from 'react-router-dom'
import HomePage from './Components/HomePage'
import ProductPage from './Components/ProductPage'
import AdminDashboard from './Components/AdminDashboard'
import Checkout from './Components/Checkout'
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import { useState } from 'react'
import ScrollToTop from './Components/ScrollToTop'
import ProtectedRoute from './Components/ProtectedRoutes'


function App() {
  const [user, setUser] = useState(JSON.parse(sessionStorage.getItem('user')));
  
  return (
    <>
    <ScrollToTop/>
    <Navbar user={user} setUser={setUser} />

    <Routes>
      <Route path='/' element={ <HomePage /> }></Route>
      
      <Route path='/signup' element={ <SignUp /> }></Route>

      <Route path='/signin' element={ <SignIn setUser={setUser} /> }></Route>

      {/* Protected Route Example */}
      <Route path="/profile" element={
          <ProtectedRoute>
            <ProfileLayout  setUser={setUser} />
          </ProtectedRoute>
        }
      />

      <Route path='/products' element={ <ItemsPage /> }></Route>

      <Route path='/product/:id' element={ <ProductPage /> }></Route>

      <Route path='/profile' element={ <ProfileLayout /> }></Route>

      <Route path='/checkout' element={ <Checkout /> }></Route>

      <Route path='/*' element={ <ErrorPage/> }></Route>

      <Route path='/admin/dashboard' element={ <AdminDashboard/> }></Route>

    </Routes>

    <Footer />
      
    <ToastContainer position="bottom-right" autoClose={3000} />
    </>
  )
}

export default App
