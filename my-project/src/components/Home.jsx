import React, { useEffect, useState } from 'react'
import ImageUpload from './ImageUpload'
import ImagePreview from './ImagePreview'
import axios from 'axios';
const Home = () => {
  const [uploadedImage, setUploadedImage] = useState(null)
  const [error, setError] = useState(null)
  const [enhancedImage, setEnhancedImage] = useState(null)
 
  const BASE_URL = "https://techhk.aoscdn.com/";
  const API_KEY=import.meta.env.VITE_API_KEY
  const [task_id, settask_id] = useState(null)
  useEffect(() => {
   if(!uploadedImage) return;
   
   // Reset states when new image is uploaded
   setEnhancedImage(null);
   setError(null);
   
   const upload=async()=>{
   try{
const formData=new FormData()
   formData.append("image_file",uploadedImage)
  const {data}=await axios.post(`${BASE_URL}/api/tasks/visual/scale`,formData,{
    headers:{
"Content-Type": "multipart/form-data",
                "X-API-KEY": API_KEY,
    },
        
  })
if(!data?.data?.task_id){
  throw new Error("failed to upload image")
}
settask_id(data.data.task_id)
   }
   catch(err){
  setError(err.message)
   }



   }
   upload()
  

  
  }, [uploadedImage])

  useEffect(() => {
    if (!task_id) return;
    
    let pollInterval;
    const fetchData = async () => {
      try {
        const { data } = await axios.get(
          `${BASE_URL}/api/tasks/visual/scale/${task_id}`,
          {
            headers: {
              "X-API-KEY": API_KEY,
            }
          }
        );
        if (!data?.data) {
          throw new Error("failed to enhance");
        }
        
        const taskData = data.data;
        console.log("Task state:", taskData.state, "Detail:", taskData.state_detail);
        
        // Check if task is completed (state != 4)
        if (taskData.state !== 4) {
          // Task completed, image should be in the response
          setEnhancedImage(taskData);
          clearInterval(pollInterval);
        }
        // If state is 4, it's still processing - continue polling
      } catch (err) {
        setError(err.message);
        clearInterval(pollInterval);
      }
    };
    
    // Poll every 2 seconds
    fetchData();
    pollInterval = setInterval(fetchData, 2000);
    
    return () => clearInterval(pollInterval);
  }, [task_id])
  
  
 console.log("task_id:",task_id)
 console.log("task_id:",enhancedImage)


  return (
    <div className='flex flex-col items-center justify-center'>

      <ImageUpload
        uploadedImage={uploadedImage}
        setUploadedImage={setUploadedImage}
      />

      <ImagePreview uploadedImage={uploadedImage} enhancedImage={enhancedImage}/>

    

    </div>
  )
}

export default Home