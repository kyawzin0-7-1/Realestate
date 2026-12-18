import "./list.scss";
import Card from "../card/Card";

function List({ posts, onDelete, onSaveChange }) {
  return (
    <div className="list">
      {posts?.map((item) => (
        <Card
          key={item.id}
          item={item}
          onDelete={onDelete}
          onSaveChange={onSaveChange}
        />
      ))}
    </div>
  );
}

export default List;
