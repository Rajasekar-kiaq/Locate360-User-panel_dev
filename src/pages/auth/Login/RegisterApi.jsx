 import axios from 'axios'

const API_KEY="AIzaSyBF-TeCTOmYV_iWywstBXXfonMwnTlxmH4"
axios.defaults.baseURL="https://identitytoolkit.googleapis.com/v1"
const REGISTER_URL=`/accounts:signUp?key=${API_KEY}`
 export const RegisterApi =(values)=>{
    
       let data = {
displayName:values.name,
        email:values.emailID,
        phonenumber:values.phonenumber,
    returnSecuretoken:true
       }
    return axios.post(REGISTER_URL,
 data
    )

    }