import { useEffect, useState } from "react";

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <section id="projects" className="p-10 text-center">
      <h2 className="text-3xl font-bold">Projects</h2>

      <div className="grid md:grid-cols-3 gap-6 mt-10">
        {projects.map((p) => (
          <div key={p._id} className="p-5 bg-gray-800 text-white rounded-lg">
            <h3 className="text-xl font-bold">{p.title}</h3>
            <p>{p.desc}</p>
            <p className="text-sm text-cyan-300">{p.tech}</p>
          </div>
        ))}
      </div>
    </section>
  );
}