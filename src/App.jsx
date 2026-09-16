import React from 'react'
import { BrowserRouter,Routes,Route,useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import  Landing  from './pages/Landing'
import  Register  from './pages/Register'
import  Login  from './pages/Login'
import CompleteProfile from './pages/CompleteProfile'
const AUTH_PAGES = ['/login', '/register','/complete-profile'];
function Layout({children}){
const {pathname} = useLocation();
const isAuthPage = AUTH_PAGES.includes(pathname);
if (isAuthPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  );
}
function App() {
  return (
    <div>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path='/' element={<Landing/>}/>
            <Route path='/register' element={<Register/>}/>
            <Route path='/login' element={<Login/>}/>
            <Route path='/complete-profile' element={<CompleteProfile/>}/>
          </Routes>
        </Layout>
      </BrowserRouter>
    </div>
  )
}

export default App
