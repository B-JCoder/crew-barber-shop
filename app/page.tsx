"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Menu, X, ChevronDown, MapPin, Phone, Mail, Users, Scissors, Star, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"

export default function CutCrewBarbershop() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "services", "gallery", "booking", "testimonials", "faq"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  const services = [
    { name: "Cut and Design", price: "$35", description: "Complete styling and design consultation" },
    { name: "Hair Cut", price: "$25", description: "Professional haircut with wash and style" },
    { name: "Boys Haircut", price: "$20", description: "Specialized cuts for young gentlemen" },
    { name: "Face Shave", price: "$20", description: "Traditional hot towel shave experience" },
    { name: "Beard Trim", price: "$15", description: "Precision beard shaping and styling" },
    { name: "Mustache Trim", price: "$10", description: "Detailed mustache grooming" },
  ]

  const testimonials = [
    { name: "Mike Johnson", rating: 5, text: "Best barbershop in Ottawa! The attention to detail is incredible." },
    { name: "David Smith", rating: 5, text: "Professional service and great atmosphere. Highly recommend!" },
    { name: "Alex Brown", rating: 5, text: "Been coming here for years. Always leave looking sharp!" },
  ]

  const faqs = [
    {
      question: "Do I need an appointment?",
      answer: "While walk-ins are welcome, we recommend booking an appointment to guarantee your preferred time slot.",
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept cash, credit cards, and digital payments including Apple Pay and Google Pay.",
    },
    {
      question: "How long does a typical haircut take?",
      answer: "A standard haircut takes about 30-45 minutes, while full services may take up to an hour.",
    },
    {
      question: "Do you offer group bookings?",
      answer: "Yes, we can accommodate group bookings for special events. Please call us to arrange.",
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Custom CSS for glassmorphism */}
      <style jsx global>{`
        .glass-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Left Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("home")}
                className={`text-sm font-medium transition-colors hover:text-yellow-400 ${
                  activeSection === "home" ? "text-yellow-400" : "text-white"
                }`}
              >
                HOME
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className={`text-sm font-medium transition-colors hover:text-yellow-400 ${
                  activeSection === "about" ? "text-yellow-400" : "text-white"
                }`}
              >
                ABOUT
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className={`text-sm font-medium transition-colors hover:text-yellow-400 ${
                  activeSection === "services" ? "text-yellow-400" : "text-white"
                }`}
              >
                SERVICES
              </button>
            </div>

            {/* Center Logo */}
            <div className="flex-shrink-0">
              <Image
                src="/logo.png"
                alt="CutCrew Barber Shop"
                width={50}
                height={50}
                className="hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Right Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("gallery")}
                className={`text-sm font-medium transition-colors hover:text-yellow-400 ${
                  activeSection === "gallery" ? "text-yellow-400" : "text-white"
                }`}
              >
                GALLERY
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className={`text-sm font-medium transition-colors hover:text-yellow-400 ${
                  activeSection === "testimonials" ? "text-yellow-400" : "text-white"
                }`}
              >
                TESTIMONIALS
              </button>
              <button
                onClick={() => scrollToSection("faq")}
                className={`text-sm font-medium transition-colors hover:text-yellow-400 ${
                  activeSection === "faq" ? "text-yellow-400" : "text-white"
                }`}
              >
                FAQ
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-black/90 backdrop-blur-md border-t border-white/10">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {["home", "about", "services", "gallery", "booking", "testimonials", "faq"].map((section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className="block px-3 py-2 text-base font-medium text-white hover:text-yellow-400 capitalize"
                  >
                    {section}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 z-0">
          <video autoPlay muted loop className="w-full h-full object-cover">
            <source src="https://v1.pinimg.com/videos/iht/720p/a5/86/e6/a586e6063ccc365ad8fc72dda5c175e1.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative z-10 text-center px-4 py-20">
          <div className="glass-card p-6 md:p-12 rounded-2xl max-w-4xl mx-auto">
            <div className="mb-8">
              <Image
                src="/logo.png"
                alt="CutCrew Barber Shop"
                width={180}
                height={180}
                className="mx-auto hover:scale-105 transition-transform duration-300 md:w-[220px] md:h-[220px]"
              />
            </div>

            <div className="space-y-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight">
                CUTCREW BARBER SHOP
              </h1>

              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-300 font-medium max-w-3xl mx-auto">
                Where Style Meets Precision
              </p>

              <div className="pt-6">
                <Button
                  onClick={() => scrollToSection("booking")}
                  className="bg-yellow-600 hover:bg-yellow-700 text-black font-semibold px-8 py-4 text-lg rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg"
                >
                  Book Appointment
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-white" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">About Us</h2>
            <div className="w-24 h-1 bg-yellow-600 mx-auto mb-8"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4 text-yellow-400">Our Story</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                CutCrew Barber Shop has been serving the Ottawa community with premium grooming services. Our skilled
                barbers combine traditional techniques with modern styles to deliver exceptional results.
              </p>
              <p className="text-gray-300 leading-relaxed">
                We believe every client deserves personalized attention and a comfortable experience. From classic cuts
                to contemporary designs, we're here to help you look and feel your best.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="glass-card p-6 rounded-xl text-center hover:scale-105 transition-transform duration-300">
                <Users className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-2">500+</h4>
                <p className="text-gray-400">Happy Clients</p>
              </div>
              <div className="glass-card p-6 rounded-xl text-center hover:scale-105 transition-transform duration-300">
                <Scissors className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-2">5+</h4>
                <p className="text-gray-400">Years Experience</p>
              </div>
              <div className="glass-card p-6 rounded-xl text-center hover:scale-105 transition-transform duration-300">
                <Star className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-2">4.9</h4>
                <p className="text-gray-400">Average Rating</p>
              </div>
              <div className="glass-card p-6 rounded-xl text-center hover:scale-105 transition-transform duration-300">
                <Clock className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-2">7</h4>
                <p className="text-gray-400">Days a Week</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-gray-900/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h2>
            <div className="w-24 h-1 bg-yellow-600 mx-auto mb-8"></div>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Professional grooming services tailored to your style and preferences
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="glass-card border-white/10 hover:scale-105 transition-all duration-300 hover:shadow-2xl"
              >
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-white">{service.name}</h3>
                    <Badge className="bg-yellow-600 text-black font-semibold">{service.price}</Badge>
                  </div>
                  <p className="text-gray-300">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Work</h2>
            <div className="w-24 h-1 bg-yellow-600 mx-auto mb-8"></div>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Discover our craftsmanship through our portfolio of premium cuts, styles, and transformations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="glass-card rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-2xl">
              <div className="relative group">
                <Image
                  src="/gallery/barbershop-interior.jpg"
                  alt="Professional barbershop interior"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-white font-semibold">Professional Environment</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-2xl">
              <div className="relative group">
                <Image
                  src="/gallery/modern-fade.jpg"
                  alt="Modern fade haircut"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-white font-semibold">Modern Fade</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-2xl">
              <div className="relative group">
                <Image
                  src="/gallery/textured-cut.jpg"
                  alt="Textured haircut style"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-white font-semibold">Textured Style</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-2xl">
              <div className="relative group">
                <Image
                  src="/gallery/professional-style.jpg"
                  alt="Professional haircut styling"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-white font-semibold">Professional Cut</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-2xl">
              <div className="relative group">
                <Image
                  src="/gallery/beard-styling.jpg"
                  alt="Beard grooming and styling"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-white font-semibold">Beard Styling</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-2xl">
              <div className="relative group">
                <Image
                  src="/gallery/classic-cut.jpg"
                  alt="Classic barbershop haircut"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-white font-semibold">Classic Cut</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-300 mb-6">Ready to experience our premium services?</p>
            <Button
              onClick={() => scrollToSection("booking")}
              className="bg-yellow-600 hover:bg-yellow-700 text-black font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Book Your Appointment
            </Button>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-20 px-4 bg-gray-900/50">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Book Appointment</h2>
            <div className="w-24 h-1 bg-yellow-600 mx-auto mb-8"></div>
            <p className="text-gray-300 text-lg">Schedule your visit and experience premium grooming services</p>
          </div>

          <div className="glass-card p-8 rounded-2xl">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <Input
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number</label>
                  <Input
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                    placeholder="(613) 000-0000"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Service</label>
                  <select className="w-full p-3 bg-white/10 border border-white/20 rounded-md text-white">
                    <option value="">Select a service</option>
                    {services.map((service, index) => (
                      <option key={index} value={service.name} className="bg-gray-800">
                        {service.name} - {service.price}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Preferred Date</label>
                  <Input type="date" className="bg-white/10 border-white/20 text-white" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Additional Notes</label>
                <Textarea
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                  placeholder="Any specific requests or preferences..."
                  rows={4}
                />
              </div>

              <Button className="w-full bg-yellow-600 hover:bg-yellow-700 text-black font-semibold py-3 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg">
                Book Appointment
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">What Our Clients Say</h2>
            <div className="w-24 h-1 bg-yellow-600 mx-auto mb-8"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="glass-card border-white/10 hover:scale-105 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                  <p className="text-white font-semibold">- {testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 bg-gray-900/50">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h2>
            <div className="w-24 h-1 bg-yellow-600 mx-auto mb-8"></div>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="glass-card p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-3 text-yellow-400">{faq.question}</h3>
                <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact/Footer Section */}
      <footer id="contact" className="bg-black border-t border-white/10">
        {/* Contact Section */}
        <div className="py-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Visit Us Today</h2>
              <div className="w-24 h-1 bg-yellow-600 mx-auto mb-8"></div>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                Experience premium grooming services in the heart of Ottawa
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 text-center mb-16">
              <div className="glass-card p-8 rounded-xl hover:scale-105 transition-transform duration-300">
                <MapPin className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-4 text-white">Our Location</h3>
                <p className="text-gray-300 mb-2">2-350 Viewmount Dr</p>
                <p className="text-gray-300 mb-4">Ottawa, ON</p>
                <Button
                  onClick={() => window.open("https://maps.google.com/?q=2-350+Viewmount+Dr,+Ottawa", "_blank")}
                  className="bg-yellow-600/20 hover:bg-yellow-600/30 text-yellow-400 border border-yellow-600/50 px-4 py-2 rounded-full text-sm transition-all duration-300"
                >
                  Get Directions
                </Button>
              </div>

              <div className="glass-card p-8 rounded-xl hover:scale-105 transition-transform duration-300">
                <Phone className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-4 text-white">Call Us</h3>
                <p className="text-gray-300 mb-4">(613) 986-2350</p>
                <p className="text-gray-400 text-sm mb-4">Mon - Sun: 9:00 AM - 8:00 PM</p>
                <Button
                  onClick={() => window.open("tel:+16139862350", "_self")}
                  className="bg-yellow-600/20 hover:bg-yellow-600/30 text-yellow-400 border border-yellow-600/50 px-4 py-2 rounded-full text-sm transition-all duration-300"
                >
                  Call Now
                </Button>
              </div>

              <div className="glass-card p-8 rounded-xl hover:scale-105 transition-transform duration-300">
                <Mail className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-4 text-white">Email Us</h3>
                <p className="text-gray-300 mb-4 break-all">manijadaulia0017@gmail.com</p>
                <p className="text-gray-400 text-sm mb-4">We'll respond within 24 hours</p>
                <Button
                  onClick={() => window.open("mailto:manijadaulia0017@gmail.com", "_self")}
                  className="bg-yellow-600/20 hover:bg-yellow-600/30 text-yellow-400 border border-yellow-600/50 px-4 py-2 rounded-full text-sm transition-all duration-300"
                >
                  Send Email
                </Button>
              </div>
            </div>

            {/* Quick Links and Services */}
            <div className="grid md:grid-cols-4 gap-8 mb-16">
              <div>
                <h4 className="text-lg font-bold mb-4 text-yellow-400">Quick Links</h4>
                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => scrollToSection("home")}
                      className="text-gray-300 hover:text-yellow-400 transition-colors"
                    >
                      Home
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => scrollToSection("about")}
                      className="text-gray-300 hover:text-yellow-400 transition-colors"
                    >
                      About Us
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => scrollToSection("services")}
                      className="text-gray-300 hover:text-yellow-400 transition-colors"
                    >
                      Services
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => scrollToSection("gallery")}
                      className="text-gray-300 hover:text-yellow-400 transition-colors"
                    >
                      Gallery
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-bold mb-4 text-yellow-400">Services</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>Cut & Design</li>
                  <li>Hair Cut</li>
                  <li>Boys Haircut</li>
                  <li>Face Shave</li>
                  <li>Beard Trim</li>
                  <li>Mustache Trim</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-bold mb-4 text-yellow-400">Business Hours</h4>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex justify-between">
                    <span>Monday</span>
                    <span>9:00 AM - 8:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Tuesday</span>
                    <span>9:00 AM - 8:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Wednesday</span>
                    <span>9:00 AM - 8:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Thursday</span>
                    <span>9:00 AM - 8:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Friday</span>
                    <span>9:00 AM - 8:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Saturday</span>
                    <span>9:00 AM - 8:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sunday</span>
                    <span>9:00 AM - 8:00 PM</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-bold mb-4 text-yellow-400">Follow Us</h4>
                <div className="flex space-x-4 mb-4">
                  <a
                    href="#"
                    className="w-10 h-10 bg-yellow-600/20 rounded-full flex items-center justify-center hover:bg-yellow-600/30 transition-colors"
                  >
                    <span className="text-yellow-400 text-sm font-bold">f</span>
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-yellow-600/20 rounded-full flex items-center justify-center hover:bg-yellow-600/30 transition-colors"
                  >
                    <span className="text-yellow-400 text-sm font-bold">ig</span>
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-yellow-600/20 rounded-full flex items-center justify-center hover:bg-yellow-600/30 transition-colors"
                  >
                    <span className="text-yellow-400 text-sm font-bold">tw</span>
                  </a>
                </div>
                <p className="text-gray-400 text-sm">Stay updated with our latest styles and offers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 py-8 px-4">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center mb-4 md:mb-0">
                <Image src="/logo.png" alt="CutCrew Barber Shop" width={50} height={50} className="mr-4" />
                <div>
                  <h5 className="text-white font-bold">CutCrew Barber Shop</h5>
                  <p className="text-gray-400 text-sm">Premium Grooming Services</p>
                </div>
              </div>

              <div className="text-center md:text-right">
                <p className="text-gray-400 text-sm mb-2">© 2024 CutCrew Barber Shop. All rights reserved.</p>
                <p className="text-gray-500 text-xs">Designed with precision and style</p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/16139862350"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg hover:scale-110 transition-all duration-300 flex items-center justify-center"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.051 3.488" />
        </svg>
      </a>
    </div>
  )
}
