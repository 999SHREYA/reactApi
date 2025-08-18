import { useEffect, useState } from "react";
import { deletePost, getPost } from "../api/PostApi";

const Posts = () => {
  const [data, setData] = useState([]);
  const getPostData = async () => {
    try {
      const res = await getPost();
      setData(res.data);
    } catch (error) {}
  };

  useEffect(() => {
    getPostData();
  }, []);

  const handleDeletePost = async (id) => {
    try {
      const del = await deletePost(id);
      if (del.status == 200) {
        const newData = data.filter((ele) => {
          return ele.id != id;
        });
        setData(newData);
      }
    } catch (error) {
        console.log(error.message)
    }
    
  };

  const handleEditPost = () =>{
    try {
        
        
    } catch (error) {
        
    }
  }
  return (
    <>
      <ul>
        {data.map((ele) => {
          const { id, title, body } = ele;
          return (
            <li key={id}>
              <p>{title}</p>
              <p>{body}</p>

              <button onClick={() => handleDeletePost(id)}>Delete</button>

              <button onClick={()=> handleEditPost(id)}>Edit</button>
            </li>
          );
        })}
      </ul>
    </>
  );
};

export default Posts;
