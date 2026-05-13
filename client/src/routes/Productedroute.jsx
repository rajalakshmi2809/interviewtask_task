import { Navigate } from "react-router-dom"

const Productedroute = ({children}) => {

   const checktoken = localStorage.getItem("jwttoken")
   if(!checktoken){
    alert("your not a valid user please login ")
     return <Navigate to={"/"} />
   }
  

  return children
}

export default Productedroute
