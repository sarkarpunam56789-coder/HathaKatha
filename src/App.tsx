import { Navigate, Route, Routes } from 'react-router-dom'
import SiteLayout from './layouts/SiteLayout'
import StudioLayout from './layouts/StudioLayout'
import Home from './pages/Home'
import Explore from './pages/Explore'
import ProductPage from './pages/ProductPage'
import ArtisanPage from './pages/ArtisanPage'
import Saved from './pages/Saved'
import NotFound from './pages/NotFound'
import StudioProfile from './pages/StudioProfile'
import StudioProducts from './pages/StudioProducts'
import StudioNewProduct from './pages/StudioNewProduct'
import StudioEnquiries from './pages/StudioEnquiries'
export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="explore" element={<Explore />} />
        <Route path="product/:id" element={<ProductPage />} />
        <Route path="artisan/:id" element={<ArtisanPage />} />
        <Route path="saved" element={<Saved />} />
        <Route path="studio" element={<StudioLayout />}>
          <Route index element={<Navigate to="profile" replace />} />
          <Route path="profile" element={<StudioProfile />} />
          <Route path="products" element={<StudioProducts />} />
          <Route path="products/new" element={<StudioNewProduct />} />
          <Route path="enquiries" element={<StudioEnquiries />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
