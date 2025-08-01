import { useState } from 'react'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm z-50 border-b border-gray-200">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold text-gray-900">Sabin</a>
        <nav className="hidden md:flex space-x-8">
          <a href="#skills" className="nav-link text-gray-600 hover:text-gray-900 transition-colors">Skills</a>
          <a href="#projects" className="nav-link text-gray-600 hover:text-gray-900 transition-colors">Projects</a>
          <a href="#contact" className="nav-link text-gray-600 hover:text-gray-900 transition-colors">Contact</a>
        </nav>
        <a href="#contact" className="hidden md:block bg-gray-900 text-white px-5 py-2 rounded-lg font-medium hover:bg-gray-700 transition-colors">
          Get In Touch
        </a>
        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-gray-800"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
          </svg>
        </button>
      </div>
      {/* Mobile Menu */}
      <div className={`${mobileMenuOpen ? 'block' : 'hidden'} md:hidden px-6 pb-4`}>
        <a href="#skills" className="block py-2 text-gray-600 hover:text-gray-900">Skills</a>
        <a href="#projects" className="block py-2 text-gray-600 hover:text-gray-900">Projects</a>
        <a href="#contact" className="block py-2 text-gray-600 hover:text-gray-900">Contact</a>
        <a href="#contact" className="block mt-2 bg-gray-900 text-white text-center px-5 py-2 rounded-lg font-medium hover:bg-gray-700">Get In Touch</a>
      </div>
    </header>
  )
}