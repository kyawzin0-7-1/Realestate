import {
  Await,
  Link,
  useLoaderData,
  useNavigate,
  useLocation,
} from "react-router-dom";

import Chat from "../../components/chat/Chat";
import List from "../../components/list/List";
import apiRequest from "../../lib/apiRequest";
import "./profilePage.scss";

import { Suspense, useContext, useEffect, useState } from "react";

import { AuthContext } from "../../context/AuthContext.jsx";

function ProfilePage() {
  const data = useLoaderData();
  const { updateUser, currentUser } = useContext(AuthContext);

  const navigate = useNavigate();
  const location = useLocation();

  const [deletedPostIds, setDeletedPostIds] = useState([]);
  const [savedPostChanges, setSavedPostChanges] = useState({});

  const handleDeletePost = (postId) => {
    setDeletedPostIds((prev) =>
      prev.includes(postId) ? prev : [...prev, postId],
    );
  };

  const handleSaveChange = (post, isSaved) => {
    setSavedPostChanges((prev) => ({
      ...prev,
      [post.id]: isSaved,
    }));
  };

  const handleLogout = async () => {
    try {
      await apiRequest.post("/auth/logout");
      updateUser(null);
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (!currentUser) {
      navigate("/login");
    }
  }, [currentUser, navigate]);

  return (
    currentUser && (
      <div className="profilePage">
        <div className="details">
          <div className="wrapper">
            <div className="title">
              <h1>User Information</h1>

              <Link to={"/profile/update"}>
                <button>Update Profile</button>
              </Link>
            </div>

            <div className="info">
              <span>
                Avatar:
                <img src={currentUser.avatar || "/noavatar.png"} alt="" />
              </span>

              <span>
                Username: <b>{currentUser.username}</b>
              </span>

              <span>
                E-mail: <b>{currentUser.email}</b>
              </span>

              <button onClick={handleLogout}>Logout</button>
            </div>

            <Suspense fallback={<p>Loading...</p>}>
              <Await
                resolve={data.postResponse}
                errorElement={<p>Error loading posts!</p>}
              >
                {(postResponse) => {
                  const serverSavedPosts = postResponse.data.saved.map(
                    (item) => item.post,
                  );

                  const serverSavedIds = new Set(
                    serverSavedPosts.map((post) => post.id),
                  );

                  const myPosts = postResponse.data.userPosts
                    .filter((post) => !deletedPostIds.includes(post.id))
                    .map((post) => ({
                      ...post,
                      isSaved:
                        savedPostChanges[post.id] !== undefined
                          ? savedPostChanges[post.id]
                          : serverSavedIds.has(post.id),
                    }));

                  const newlySavedPosts = postResponse.data.userPosts.filter(
                    (post) =>
                      savedPostChanges[post.id] === true &&
                      !serverSavedIds.has(post.id),
                  );

                  const savedPosts = [...serverSavedPosts, ...newlySavedPosts]
                    .filter(
                      (post) =>
                        savedPostChanges[post.id] !== false &&
                        !deletedPostIds.includes(post.id),
                    )
                    .map((post) => ({
                      ...post,
                      isSaved: true,
                    }));

                  return (
                    <>
                      <div className="title">
                        <h1>My List</h1>

                        <Link to={"/add"}>
                          <button>Create New Post</button>
                        </Link>
                      </div>

                      <List
                        posts={myPosts}
                        onDelete={handleDeletePost}
                        onSaveChange={handleSaveChange}
                      />

                      <div className="title">
                        <h1>Saved List</h1>
                      </div>

                      <List
                        posts={savedPosts}
                        onDelete={handleDeletePost}
                        onSaveChange={handleSaveChange}
                      />
                    </>
                  );
                }}
              </Await>
            </Suspense>
          </div>
        </div>

        <div className="chatContainer">
          <div className="wrapper">
            <Suspense fallback={<p>Loading...</p>}>
              <Await
                resolve={data.chatResponse}
                errorElement={<p>Error loading chats!</p>}
              >
                {(chatResponse) => (
                  <Chat
                    chats={chatResponse.data}
                    initialChatId={location.state?.chatId}
                  />
                )}
              </Await>
            </Suspense>
          </div>
        </div>
      </div>
    )
  );
}

export default ProfilePage;
