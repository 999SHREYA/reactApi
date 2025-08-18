import React, { useEffect, useState } from 'react'
import { postData } from '../api/PostApi';

const Form = ({data,setData, updateDataApi,setUpdateDataApi}) => {

    const [addData, setAddData] = useState({
        title:"",
        body:""
    });

    useEffect(()=>{
        updateDataApi && setAddData({
            title: updateDataApi.title || "",
            body:updateDataApi.body || ""
        })
    },[updateDataApi])




    const handleInputChange =(e)=>{
        const name = e.target.name;
        const value = e.target.value;

        setAddData((prev) => {
            return {
                ...prev,
                [name]:value,
            }
        })
    }

    const addPostData = async() =>{
      const res =   await postData(addData)
      if(res.status == 201){
        setData([...data, res.data])
        setAddData({title:"", body:""})
      }
    }

    const handleFormSubmit = (e) => {
        e.preventDefault();
        addPostData();
    }
    
  return (

    <form onSubmit={handleFormSubmit}>
        <div>
            <label htmlFor="title"></label>
            <input type="text" name="title" id="title"  value={addData.title} onChange={handleInputChange}/>
        </div>

         <div>
            <label htmlFor="body"></label>
            <input type="text" name="body" id="body" value={addData.body} onChange={handleInputChange} />
        </div>
        <button type="submit" className='button'>Add</button>
    </form>
  )
}

export default Form