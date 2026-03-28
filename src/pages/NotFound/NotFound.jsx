import React from 'react'
import { useLocation, useNavigate } from 'react-router'
import { ROUTES } from '../../const';

export const NotFound = () => {

  const location= useLocation();
  console.log(location);
  const navigate = useNavigate();

  const handleGoHome = () => {
    const token = localStorage.getItem("token")
      if(token){
        navigate(ROUTES.STATISTICS)
      }else{
        navigate(ROUTES.LOGIN)
      }
  }

  return (
    <div className='w-full h-screen flex flex-col items-center justify-center'>
      <div className='mb-40'>
        <img className='w-250' src='../../../public/404error.png' alt="" />
      </div>
      <div className='text-center text-gray-700 absolute bottom-35'>
        <h1 className='font-bold text-4xl'>404 xətası: Səhivə tapılmadı.</h1>
        <p className='py-4 pb-6 font-medium'><span className='text-red-500'>{location.pathname.replace("/","")}</span>, axtarılan səhifə tapılmadı.</p>
        <button onClick={handleGoHome} className='text-lg font-medium bg-blue-400 text-white py-2 px-5 rounded-3xl cursor-pointer'>Əsas səhifəyə qayıt</button>
      </div>
    </div>
  )
}
