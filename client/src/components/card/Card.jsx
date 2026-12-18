import { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import apiRequest from "../../lib/apiRequest";
import "./card.scss";

function Card({ item, onDelete, onSaveChange }) {
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [isSaved, setIsSaved] = useState(!!item.isSaved);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setIsSaved(!!item.isSaved);
  }, [item.id, item.isSaved]);

  const isOwner = currentUser?.id === item.userId;

  const handleSave = async () => {
    if (!currentUser) {
      navigate("/login");
      return;
    }

    if (isSaving) return;

    try {
      setIsSaving(true);

      const res = await apiRequest.post("/users/save", {
        postId: item.id,
      });

      const nextSaved = res.data.msg === "Post saved";

      setIsSaved(nextSaved);

      if (onSaveChange) {
        onSaveChange(item, nextSaved);
      }
    } catch (err) {
      console.log("Save error:", err);
      alert(err.response?.data?.msg || "Failed to save property!");
    } finally {
      setIsSaving(false);
    }
  };

  const handleMessage = async () => {
    if (!currentUser) {
      navigate("/login");
      return;
    }

    if (isOwner) {
      alert("This is your own property!");
      return;
    }

    try {
      const res = await apiRequest.post("/chats", {
        receiverId: item.userId,
      });

      navigate("/profile", {
        state: {
          chatId: res.data.id,
        },
      });
    } catch (err) {
      console.log("Chat error:", err);
      alert(err.response?.data?.msg || "Failed to open chat!");
    }
  };

  const handleDelete = async () => {
    if (!currentUser) {
      navigate("/login");
      return;
    }

    if (isDeleting) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this property?",
    );

    if (!confirmed) return;

    try {
      setIsDeleting(true);

      await apiRequest.delete("/posts/" + item.id);

      if (onDelete) {
        onDelete(item.id);
      }
    } catch (err) {
      console.log("Delete error:", err);
      alert(err.response?.data?.msg || "Failed to delete property!");
      setIsDeleting(false);
    }
  };

  return (
    <div className="card">
      <Link to={`/post/${item.id}`} className="imageContainer">
        <img src={item.images?.[0] || "/no-image.png"} alt={item.title} />
      </Link>

      <div className="textContainer">
        <h2 className="title">
          <Link to={`/post/${item.id}`}>{item.title}</Link>
        </h2>

        <p className="address">
          <img src="/pin.png" alt="" />
          <span>{item.address}</span>
        </p>

        <p className="price">$ {item.price}</p>

        <div className="bottom">
          <div className="features">
            <div className="feature">
              <img src="/bed.png" alt="" />
              <span>{item.bedroom} bedroom</span>
            </div>

            <div className="feature">
              <img src="/bath.png" alt="" />
              <span>{item.bathroom} bathroom</span>
            </div>
          </div>

          <div className="icons">
            <button
              type="button"
              className={`icon saveIcon ${isSaved ? "active" : ""}`}
              title={isSaved ? "Remove from saved" : "Save property"}
              onClick={handleSave}
              disabled={isSaving}
            >
              <img src="/save.png" alt="Save" />
            </button>

            <button
              type="button"
              className="icon"
              title="Message owner"
              onClick={handleMessage}
            >
              <img src="/chat.png" alt="Chat" />
            </button>

            {isOwner && (
              <button
                type="button"
                className="icon deleteIcon"
                title="Delete property"
                onClick={handleDelete}
                disabled={isDeleting}
              >
                {isDeleting ? (
                  "..."
                ) : (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 6h18" />
                    <path d="M8 6V4h8v2" />
                    <path d="M19 6l-1 14H6L5 6" />
                    <path d="M10 11v6M14 11v6" />
                  </svg>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;
