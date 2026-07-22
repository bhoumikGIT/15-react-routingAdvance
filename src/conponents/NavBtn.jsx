import { useNavigate } from "react-router-dom"


export const NavBtn = () => {
   const Navigate = useNavigate()
  return (
   <div className="flex gap-4">

     <button className="text-sm h-7 mt-1.5 bg-amber-100 rounded-4xl active:scale-95 px-4 text-amber-700"
     onClick={() => {
        Navigate(-1)
     }}>
        Back
    </button>

    <button className="text-sm h-7 mt-1.5 bg-amber-100 rounded-4xl active:scale-95 px-4 text-amber-700"
    onClick={() => {
        Navigate(+1)
     }}>
        Next
    </button>

   </div>
  )
}
