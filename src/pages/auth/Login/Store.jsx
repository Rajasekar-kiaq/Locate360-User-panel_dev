import React from 'react'

export const storedData = (data)=>{
    localStorage.setItem("idToken",data.idToken)
         console.log(data.idToken)       }

export const getUserData =()=>{
       return localStorage.getItem("idToken")
    }