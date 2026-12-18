import "./listPage.scss";

import Filter from "../../components/filter/Filter";
import Card from "../../components/card/Card";
import Map from "../../components/map/Map";

import { Await, useLoaderData } from "react-router-dom";

import { Suspense, useEffect, useState } from "react";

function ListPage() {
  const data = useLoaderData();

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    setPosts([]);

    data.postResponse
      .then((response) => {
        setPosts(response.data);
      })
      .catch((err) => {
        console.log("Failed to load posts:", err);
      });
  }, [data.postResponse]);

  const handleDelete = (postId) => {
    setPosts((prev) => prev.filter((post) => post.id !== postId));
  };

  return (
    <div className="listPage">
      <div className="listContainer">
        <div className="wrapper">
          <Filter />

          <Suspense fallback={<p className="loading">Loading...</p>}>
            <Await
              resolve={data.postResponse}
              errorElement={<p className="error">Error loading posts!</p>}
            >
              {() => (
                <div className="cards">
                  {posts.length > 0 ? (
                    posts.map((post) => (
                      <Card key={post.id} item={post} onDelete={handleDelete} />
                    ))
                  ) : (
                    <p>No properties found.</p>
                  )}
                </div>
              )}
            </Await>
          </Suspense>
        </div>
      </div>

      <div className="mapContainer">
        <Suspense fallback={<p>Loading map...</p>}>
          <Await
            resolve={data.postResponse}
            errorElement={<p>Error loading map!</p>}
          >
            {() => <Map items={posts} />}
          </Await>
        </Suspense>
      </div>
    </div>
  );
}

export default ListPage;
