export default function Stats() {
  return (
    <section className="container mx-auto px-6 pb-24 fade-in-up">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="text-center">
          <h4 className="text-4xl font-bold text-emerald-500">2+</h4>
          <p className="text-gray-500 mt-1">Years Learning</p>
        </div>
        <div className="text-center">
          <h4 className="text-4xl font-bold text-emerald-500">10+</h4>
          <p className="text-gray-500 mt-1">Projects Built</p>
        </div>
        <div className="text-center">
          <h4 className="text-4xl font-bold text-emerald-500">15+</h4>
          <p className="text-gray-500 mt-1">Technologies Explored</p>
        </div>
        <div className="text-center">
          <h4 className="text-4xl font-bold text-emerald-500">Oct 2025</h4>
          <p className="text-gray-500 mt-1">Graduation Goal</p>
        </div>
      </div>
    </section>
  )
}