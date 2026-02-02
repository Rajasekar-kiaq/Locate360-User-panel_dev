export const storedData = (data)=>{
    // const token =data.idToken
    localStorage.setItem("idToken",data.idToken)}


    export const getUserData =()=>{
       return localStorage.getItem("idToken")
    }