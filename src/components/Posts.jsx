import { useEffect, useState } from "react";
import { deletePost, getPost } from "../api/PostApi";
import Form from "./Form";

const Posts = () => {
  const [data, setData] = useState([]);
  const [updateDataApi, setUpdateDataApi] = useState({})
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

  const handleUpdatePost = (ele) => setUpdateDataApi(ele)
//     try {

        
//     } catch (error) {
        
//     }
//   }
  return (
    <>

    <section>

        <Form data={data} setData={setData} updateDataApi={updateDataApi} setUpdateDataApi={setUpdateDataApi}/>
    </section>

    <section>
      <ul>
        {data.map((ele) => {
          const { id, title, body } = ele;
          return (
            <li key={id}>
              <p>{title}</p>
              <p>{body}</p>

              <button onClick={() => handleDeletePost(id)}>Delete</button>

              <button onClick={()=> handleUpdatePost(ele)}>Edit</button>
            </li>
          );
        })}
      </ul>

      </section>
    </>
  );
};

export default Posts;
