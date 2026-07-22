import { Link, useNavigate } from "react-router-dom"
import { NavBtn } from "./NavBtn"

export const Nav = () => {
  const Navigate = useNavigate()
  return (
    <div className=" flex justify-between bg-amber-600 p-5 text-3xl font-bold">

      <div className="flex gap-10">
      <button
        className="active:scale-95" 
        onClick={() => {
          Navigate('/')
        }}>
          Bhoumik
        </button>
        <NavBtn/>
      </div>

        <div className="flex gap-12">
            <Link className='text-lg font-bold' to='/' >Home</Link>
            <Link className='text-lg font-bold' to='/about'>About</Link>
            <Link className='text-lg font-bold' to='/contact'>Contact</Link>
            <Link className='text-lg font-bold' to='/course'>Course</Link>
            <Link className='text-lg font-bold' to='/product'>Product</Link>
        </div>
    </div>
  )
}
