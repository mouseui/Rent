import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import VillaDetail from '../pages/Villadetail'
import RentForm from '../pages/Rentform'
import Profile from '../pages/Profile'
import SearchResults from '../pages/SearchResults'
import UnitList from '../pages/UnitList'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/villa/:id" element={<VillaDetail />} />
      <Route path="/sewa/:id" element={<RentForm />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/search" element={<SearchResults />} />
      <Route path= "/unit" element= {<UnitList />} />
    </Routes>
  )
}
