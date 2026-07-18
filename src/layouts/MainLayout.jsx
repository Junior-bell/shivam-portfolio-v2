import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import AnimatedBackground from "../components/AnimatedBackground"
import NoiseOverlay from "../components/NoiseOverlay"

export default function MainLayout({ children }) {
  return (
    <>
      <AnimatedBackground />
      <NoiseOverlay />
      <Navbar />
      <main className="relative z-10" role="main">
        {children}
      </main>
      <Footer />
    </>
  )
}
