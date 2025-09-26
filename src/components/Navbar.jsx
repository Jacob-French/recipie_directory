import { Link } from "react-router-dom";

export default function Navbar(){

  return(
    <div className="bg-pink-900 text-gray-50 font-[Raleway]">
      <nav className="max-w-200 m-auto flex flex-row items-center min-h-20">
        <Link to="home" className="mr-auto">
          <h1 className="text-2xl font-medium">Cooking Ninja</h1>
        </Link>
        <Link to="create" className={`
            border-1 border-white rounded-sm p-2 hover:bg-pink-700
          `}>Create Recipe</Link>
      </nav>
    </div>
  )
}