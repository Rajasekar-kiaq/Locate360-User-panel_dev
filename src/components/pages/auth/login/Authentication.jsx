import  { getUserData }  from "./Store"

export const isAuthenticated=()=>{
return getUserData()!=null?true:false
}