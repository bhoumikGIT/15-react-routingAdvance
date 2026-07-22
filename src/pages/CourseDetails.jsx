import { useParams } from "react-router-dom"


export const CourseDetails = () => {
    const param = useParams()
  return (
    
    <div className="absolute top-1/2 left-1/2 -translate-1/2 text-7xl font-bold whitespace-nowrap capitalize">
        {param.id} Course Details
    </div>
  )
}
