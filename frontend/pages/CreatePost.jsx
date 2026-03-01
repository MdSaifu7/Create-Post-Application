import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const navigate = useNavigate();
    const formData = new FormData(e.target);

    axios.post("http://localhost:3333/create-post", formData).then((res) => {
      console.log(res);
      navigate("/feed");
    });
  };

  return (
    <div className="w-full h-screen bg-gray-600">
      <h1 className="text-3xl text-white text-center">Create Post</h1>

      <div className="w-full flex justify-center mt-5">
        <form
          className="w-1/4 bg-gray-400 flex flex-col items-center gap-4 px-10 py-5 rounded  "
          onSubmit={handleSubmit}
        >
          <input
            className="w-full h-[18vh] border-2 rounded-2xl text-center px-2"
            type="file"
            accept="image/*"
            name="image"
          />
          <input
            className="border-1 p-5 rounded-2xl"
            type="text"
            name="caption"
            placeholder="caption"
          />
          <input
            className="
          bg-green-600 px-6 py-2 rounded-2xl text-white"
            type="submit"
          />
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
