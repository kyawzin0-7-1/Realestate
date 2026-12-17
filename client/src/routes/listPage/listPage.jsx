import "./listPage.scss";
import Filter from "../../components/filter/Filter";
import Card from "../../components/card/Card";
import Map from "../../components/map/Map";
import { Await, useLoaderData } from "react-router-dom";
import { Suspense } from "react";

function ListPage() {
  const data = useLoaderData();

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
              {(postResponse) => (
                <div className="cards">
                  {postResponse.data.length > 0 ? (
                    postResponse.data.map((post) => (
                      <Card key={post.id} item={post} />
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
            {(postResponse) => <Map items={postResponse.data} />}
          </Await>
        </Suspense>
      </div>
    </div>
  );
}

export default ListPage;
