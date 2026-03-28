import React from 'react'
import { BackServer } from '../../../components/Back-end/BackEnd'
import { FaCogs } from "react-icons/fa";

export const HomePage = () => {
  return (

      <div className='h-full'>
        <div className=' bg-blue-500 p-3 text-white'><FaCogs/></div>
        <div className='h-full border-l border-b border-r border-blue-500 p-3'>
          <table className='w-full text-center'>
            <tr>
              <td className='border border-t-gray-200 w-65 py-2'>S.A.A</td>
              <td className='border border-t-gray-200'>{BackServer.firstName} {BackServer.lastName}</td>
            </tr>
             <tr>
              <td className='border w-65 py-2'>Fakultə</td>
              <td className='border'>{BackServer.faculty}</td>
            </tr>
             <tr>
              <td className='border w-65 py-2'>İxtisas</td>
              <td className='border'>{BackServer.specialization}</td>
            </tr>
            <tr>
              <td className='border w-65 py-2'>Qrup</td>
              <td className='border'>{BackServer.group}</td>
            </tr> 
          </table>
        </div>
      </div>

  )
}
