import React from 'react'

const ImagePreview = ({ uploadedImage,enhancedImage }) => {
  return (
    <div className='grid grid-cols-1 gap-4 mt-6 md:grid-cols-2 justify-items-center'>

      {/* Original Image */}
      <div className='bg-white h-56 w-56 rounded-lg text-center shadow-lg overflow-hidden'>
        
        <div className='bg-black text-white py-1'>
          <h1>Original Image</h1>
        </div>

        {uploadedImage && (
          <img
            src={URL.createObjectURL(uploadedImage)}
            alt="original"
            className='h-full w-full object-cover'
          />
        )}

      </div>

      {/* Enhanced Image */}
      <div className='bg-white h-56 w-56 rounded-lg text-center shadow-lg overflow-hidden'>
        
        <div className='bg-blue-600 text-white py-1'>
          <h1>Enhanced Image</h1>
        </div>
        {enhancedImage && (
          <img 
            src={enhancedImage.image || enhancedImage.image_url || enhancedImage} 
            className='h-full w-full object-cover'
            alt="enhanced"
          />
        )}
        {!enhancedImage && uploadedImage  && <div className='p-4 h-10 w-10 border-4 border-gray-400 rounded-full m-auto mt-15 animate-spin border-t-transparent '></div>}
      </div>

    </div>
  )
}

export default ImagePreview