import { Route, Routes } from "react-router-dom"
import { MainLayout } from "./layout/MainLayout"
import { Home } from "./pages/home/Home"
import { About } from "./pages/about/about"


function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
