export default function Projects() {
  const projects = [
    {
      title: "Gym AI Assistant",
      description: "A personalized workout and meal planner powered by AI. Provides customized fitness guidance and nutrition recommendations based on user goals and preferences.",
      image: "https://placehold.co/600x400/10b981/ffffff?text=Gym+AI+Assistant",
      link: "#"
    },
    {
      title: "Muscle AI Coach",
      description: "AI-powered fitness coach that guides workouts based on user input. Real-time form corrections and personalized training plans for optimal muscle development.",
      image: "https://placehold.co/600x400/3b82f6/ffffff?text=Muscle+AI+Coach",
      link: "#"
    },
    {
      title: "Budget AI App",
      description: "Smart budgeting tool designed for students to track expenses and savings. AI-powered insights help optimize spending habits and achieve financial goals.",
      image: "https://placehold.co/600x400/f59e0b/ffffff?text=Budget+AI+App",
      link: "#"
    },
    {
      title: "Smart Cafe App",
      description: "Intuitive UX/UI design for a seamless cafe ordering experience. Modern interface design focused on user engagement and efficient order management.",
      image: "https://placehold.co/600x400/8b5cf6/ffffff?text=Smart+Cafe+App",
      link: "#"
    }
  ]

  return (
    <section id="projects" className="py-20 fade-in-up">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Featured Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <img 
                src={project.image} 
                alt={`${project.title} Thumbnail`} 
                className="w-full h-48 object-cover" 
              />
              <div className="p-6">
                <h3 className="project-title text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <a href={project.link} className="font-medium text-emerald-600 hover:text-emerald-500">
                  View Details →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}