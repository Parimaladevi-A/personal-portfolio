export default function Navbar() {
  return (
    <nav className="p-4 bg-black text-white flex justify-between">
      <h1 className="font-bold">My Portfolio</h1>
      <div className="space-x-4">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}