import Header from "@/components/Header"
import Hero from "@/components/Hero"
import Airport from "@/components/Airport"
import Tours from "@/components/Tours"
import Fleet from "@/components/Fleet"
import Booking from "@/components/Booking"
import Wedding from "@/components/Wedding"
import Reviews from "@/components/Reviews"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="poleng" aria-hidden="true" />
        <Airport />
        <Tours />
        <Fleet />
        <Booking />
        <Wedding />
        <Reviews />
      </main>
      <div className="poleng" aria-hidden="true" />
      <Footer />
    </>
  )
}
