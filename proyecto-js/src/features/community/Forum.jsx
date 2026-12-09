import { useState, useEffect } from "react";
import { db } from "../../config/firebase";
import {
  collection,
  addDoc,
  serverTimestamp,
  onSnapshot,
  query,
  orderBy,
} from "firebase/firestore";
import StatusBanner from "../../components/ui/StatusBanner";
import { useReveal } from "../../hooks/useReveal";

const Forum = () => {
  const { ref, isVisible } = useReveal();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [author, setAuthor] = useState("");
  const [feedback, setFeedback] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const q = query(
      collection(db, "forumComments"),
      orderBy("timestamp", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const commentsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setComments(commentsData);
    });

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: "", text: "" });

    if (author.trim() === "" || newComment.trim() === "") {
      setFeedback({
        type: "error",
        text: "Por favor, completa tu nombre y tu comentario.",
      });
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, "forumComments"), {
        author: author.trim(),
        comment: newComment.trim(),
        timestamp: serverTimestamp(),
      });
      setNewComment("");
      setAuthor("");
      setFeedback({
        type: "success",
        text: "Comentario publicado en el foro.",
      });
    } catch (error) {
      console.error("Error al agregar comentario:", error);
      setFeedback({
        type: "error",
        text: "No se pudo publicar el comentario. Inténtalo de nuevo.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      ref={ref}
      aria-labelledby="forum-title"
      className={`surface-card forum-card reveal ${isVisible ? "is-visible" : ""}`}
    >
      <div className="section-header">
        <h2 id="forum-title">Foro de la comunidad</h2>
        <p className="section-description">
          Comparte tus ideas y preguntas sobre Inteligencia Artificial en tiempo
          real.
        </p>
      </div>

      <StatusBanner type={feedback.type} message={feedback.text} />

      <form onSubmit={handleSubmit} className="form-stack">
        <div className="field-group">
          <label htmlFor="forum-author" className="field-label">
            Tu nombre
          </label>
          <input
            id="forum-author"
            name="author"
            type="text"
            autoComplete="name"
            placeholder="Ej. Fernando Sotelo"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
            className="field-control"
          />
        </div>

        <div className="field-group">
          <label htmlFor="forum-comment" className="field-label">
            Comentario
          </label>
          <textarea
            id="forum-comment"
            name="comment"
            placeholder="Escribe tu comentario o pregunta..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            required
            className="field-control"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn-primary"
        >
          {submitting ? "Publicando..." : "Publicar comentario"}
        </button>
      </form>

      <div className="comment-list">
        <h3>Comentarios recientes ({comments.length})</h3>
        {comments.length === 0 ? (
          <p className="empty-state">
            Aún no hay comentarios. Sé la primera persona en participar.
          </p>
        ) : (
          comments.map((comment) => (
            <article className="comment-card" key={comment.id}>
              <div className="comment-meta">
                <strong className="comment-author">{comment.author}</strong>
                <time className="comment-time">
                  {comment.timestamp
                    ? new Date(
                        comment.timestamp.seconds * 1000
                      ).toLocaleString("es-ES")
                    : "Publicando..."}
                </time>
              </div>
              <p>{comment.comment}</p>
            </article>
          ))
        )}
      </div>
    </section>
  );
};

export default Forum;
