export default function Hero() {
  return (
    <section className="container mx-auto px-6 pt-32 pb-12 text-center">
      <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-900">
        Hi there 👋 I'm Sabin!
        <span className="block text-gradient mt-2">Passionate Tech Explorer</span>
      </h1>
      <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
        IT Student in Australia building AI-powered web apps, UX/UI designs, and creative digital solutions. 
        Blending tech with business ideas to solve real-world problems.
      </p>
      <div className="mt-8 flex justify-center space-x-6">
        {/* Social Icons */}
        <div className="relative group">
          <a href="https://www.linkedin.com/in/sabin-man-singh-pradhan-a26028307/" target="_blank" rel="noopener noreferrer" className="text-blue-600 transition-opacity hover:opacity-75">
            <svg className="w-8 h-8" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <title>LinkedIn</title>
              <path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
            </svg>
          </a>
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition-all duration-300 origin-bottom bg-gray-800 text-white text-xs rounded-md px-2 py-1 whitespace-nowrap">LinkedIn</span>
        </div>
        <div className="relative group">
          <a href="https://github.com/Sabinmsp/sabinmsp" target="_blank" rel="noopener noreferrer" className="text-gray-800 transition-opacity hover:opacity-75">
            <svg className="w-8 h-8" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <title>GitHub</title>
              <path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
          </a>
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition-all duration-300 origin-bottom bg-gray-800 text-white text-xs rounded-md px-2 py-1 whitespace-nowrap">GitHub</span>
        </div>
        <div className="relative group">
          <a href="mailto:sabinmsp.dev@gmail.com" className="text-orange-500 transition-opacity hover:opacity-75">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
          </a>
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition-all duration-300 origin-bottom bg-gray-800 text-white text-xs rounded-md px-2 py-1 whitespace-nowrap">Email</span>
        </div>
        <div className="relative group">
          <a href="#" target="_blank" rel="noopener noreferrer" className="text-purple-500 transition-opacity hover:opacity-75">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
          </a>
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition-all duration-300 origin-bottom bg-gray-800 text-white text-xs rounded-md px-2 py-1 whitespace-nowrap">Calendar</span>
        </div>
        <div className="relative group">
          <a href="#" target="_blank" rel="noopener noreferrer" className="text-red-500 transition-opacity hover:opacity-75">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
          </a>
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition-all duration-300 origin-bottom bg-gray-800 text-white text-xs rounded-md px-2 py-1 whitespace-nowrap">Resume</span>
        </div>
      </div>
      <div className="mt-10">
        <a href="#projects" className="bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-700 transition-transform hover:scale-105 inline-block">
          Explore My Work
        </a>
      </div>
    </section>
  )
}