import { Link, Outlet } from "react-router-dom"

export const Product = () => {
  return (
    <div>

      <div className="flex gap-5 font-bold justify-center pt-4">
            <Link className='text-lg font-bold' to='/product/men'>Men</Link>
            <Link className='text-lg font-bold' to='/product/women'>Women</Link>
            <Link className='text-lg font-bold' to='/product/kids'>Kid</Link>
      </div>

      <Outlet/>
      
    </div>

  )
}
