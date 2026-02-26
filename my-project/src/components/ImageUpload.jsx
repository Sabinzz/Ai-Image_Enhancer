import React from 'react'

const ImageUpload = ({setUploadedImage,UploadedImage}) => {

  return (
    <div className='h-22 shadow-lg text-center relative  w-75 rounded-lg bg-white'>
       
            <label className='block hover:border-gray-400 cursor-pointer relative border-dashed z-100  px-2 whitespace-nowrap py-7 rounded-lg border-2 mx-3 mt-3 border-gray-300 ' htmlFor="UploadImg"></label>
<input
onChange={(e)=>{
  const file=e.target.files[0]
setUploadedImage(file)
}}
type="file" id='UploadImg' className='hidden' />
      <p className='absolute top-7 left-5'>Click and drag to upload your Image</p>

    </div>
  )
}

export default ImageUpload