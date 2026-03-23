import Footer from "./components/Footer"
import Header from "./components/Header"
import HeroPage2 from "./components/HeroPage2"
import HeroPage from "./components/HeroPage"
import ImageSlider from "./components/ImageSlider"
import HeroPage3 from "./components/HeroPage3"
import SignaturePage from "./components/SignaturePage"
import FAQ from "./components/FAQ"
import Review from "./components/Review"


const App = () => {
  return (
    <div>
      <Header />
      <HeroPage />
      <HeroPage2 />
      <ImageSlider />
      <HeroPage3 />
      <SignaturePage />
      <FAQ />
      <Review />
      <Footer />
    </div>
  )
}

export default App