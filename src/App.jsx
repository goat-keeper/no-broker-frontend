import { BrowserRouter,Routes,Route,useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import  Landing  from './pages/Landing'
import  Register  from './pages/Register'
import  Login  from './pages/Login'
import CompleteProfile from './pages/CompleteProfile'
import Enquiries from './pages/Enquiries'
import Favorites from './pages/Favorites'
import MyProperties from './pages/MyProperties'
import NotFound from './pages/NotFound'
import PostProperty from './pages/PostProperty'
import Profile from './pages/Profile'
import PropertyEdit from './pages/PropertyEdit'
import PropertyDetail from './pages/PropertyDetail'
import {
  PropertyResultsPage,
} from './pages/PropertyPages'
const AUTH_PAGES = ['/login', '/signup','/complete-profile'];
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
            <Route path='/signup' element={<Register/>}/>
            <Route path='/login' element={<Login/>}/>
            <Route path='/complete-profile' element={<CompleteProfile/>}/>
            <Route path='/properties' element={<PropertyResultsPage/>}/>
            <Route path='/properties/:propertyId/edit' element={<PropertyEdit/>}/>
            <Route path='/properties/:propertyId' element={<PropertyDetail/>}/>
            <Route path='/buy' element={<PropertyResultsPage defaultType='buy'/>}/>
            <Route path='/rent' element={<PropertyResultsPage defaultType='rent'/>}/>
            <Route path='/favorites' element={<Favorites/>}/>
            <Route path='/enquiries' element={<Enquiries/>}/>
            <Route path='/sell' element={<PostProperty/>}/>
            <Route path='/post-property' element={<PostProperty/>}/>
            <Route path='/my-properties' element={<MyProperties/>}/>
            <Route path='/profile' element={<Profile/>}/>
            <Route path='*' element={<NotFound/>}/>
          </Routes>
        </Layout>
      </BrowserRouter>
    </div>
  )
}

export default App
