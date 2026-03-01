import React, { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
const Feed = () => {
  const [posts, setPosts] = useState([
    {
      image:
        "https://imgs.search.brave.com/3w3_ES5B49iTOhpeseuDwLd1Q5Gb3L4A2Sf5afpp7kg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wbGF0/Zm9ybS52b3guY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy9zaXRl/cy8yL2Nob3J1cy91/cGxvYWRzL2Nob3J1/c19hc3NldC9maWxl/LzE2MjkzNDg0L3k5/Y21VYVNRLmpwZWc_/cXVhbGl0eT05MCZz/dHJpcD1hbGwmY3Jv/cD0wLDEyLjcxNDI4/NTcxNDI4NiwxMDAs/NzQuNTcxNDI4NTcx/NDI5Jnc9MjQwMA",
      caption: "Tyrion Lannister",
    },
    {
      image:
        "https://imgs.search.brave.com/xrqJ5ibABs9OTB06ojsVtU6rwXn59IcK_RKP6uuaoZw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvZ2Ft/ZS1vZi10aHJvbmVz/LXBpY3R1cmVzLTc0/eXl1czNsYXdwcDF4/YjYuanBn",
      caption: "King Joffery",
    },
  ]);

  useEffect(() => {
    axios.get("http://localhost:3333/posts").then((res) => {
      console.log(res.data.posts);
      const allPosts = [...posts, ...res.data.posts];
      setPosts(allPosts);
    });
  }, []);

  const allPosts = posts.map((p) => {
    return (
      <div className="w-[26%] p-8 flex flex-col gap-2 shadow">
        <img src={p.image} className="w-full h-[21vh]" />
        <p className="text-center ">{p.caption}</p>
      </div>
    );
  });

  return (
    <div>
      <h1 className="text-center text-4xl">Posts</h1>
      <div className="w-full flex gap-2 flex-wrap">{allPosts}</div>
    </div>
  );
};

export default Feed;
