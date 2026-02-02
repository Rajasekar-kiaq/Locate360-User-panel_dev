 import axios from 'axios'
import { getUserData } from './Store'
const API_KEY="AIzaSyBF-TeCTOmYV_iWywstBXXfonMwnTlxmH4"
axios.defaults.baseURL="https://identitytoolkit.googleapis.com/v1"
const REGISTER_URL=`/accounts:signUp?key=${API_KEY}`
const LOGIN_URL=`/accounts:signInWithPassword?key=${API_KEY}`
const USER_URL=`/accounts:lookup?key=${API_KEY}`
//const getUserData = localStorage.getItem(response.data.idToken)

 export const RegisterApi =(values)=>{
    
       let data = {
displayName:values.name,
        email:values.emailId,
        password:values.password,
    returnSecureToken:true
       }
       
    return axios.post(REGISTER_URL,
 data
    )

    }

    export const LoginApi =(values)=>{
    
       let data = {
//displayName:values.name,
        email:values.email,
        password:values.password,
    returnSecureToken: true
       }
       
    return axios.post(LOGIN_URL,
 data
    )

    }


    export const userDetailsApi=()=>{
        const idToken = getUserData()
        //const data={idToken:userData.idToken}
        return axios.post(USER_URL,{idToken:idToken})
    }