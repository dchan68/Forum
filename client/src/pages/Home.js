import React from "react";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [listOfPosts, setListOfPosts] = useState([]);
  let navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:3001/posts").then((response) => {
      setListOfPosts(response.data);
    });
  }, []);

  const likeAPost = (postId) => {
    axios
      .post(
        "http://localhost:3001/likes",
        { PostId: postId },
        {
          headers: {
            accessToken: localStorage.getItem("accessToken"),
          },
        },
      )
      .then((response) => {
        setListOfPosts(
          listOfPosts.map((post) => {
            if (post.id === postId) {
              if (response.data.liked) {
                return { ...post, Likes: [...post.Likes, 0] };
              } else {
                const likesArray = post.Likes;
                likesArray.pop(); //remove one element from array
                return { ...post, Likes: likesArray };
              }
            } else {
              return post;
            }
          }),
        );
      });
  };

  return (
    <div>
      {listOfPosts.map((post) => {
        return (
          <div key={post.id} className="post">
            <div className="title">{post.title}</div>
            <div
              className="body"
              onClick={() => {
                navigate(`/post/${post.id}`);
              }}
            >
              {post.postText}
            </div>
            <div className="footer">
              {post.username}{" "}
              <button onClick={() => likeAPost(post.id)}>Like</button>
              <label>{post.Likes.length}</label>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Home;
