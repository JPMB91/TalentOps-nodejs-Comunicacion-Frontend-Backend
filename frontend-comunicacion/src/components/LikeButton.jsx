import { useState } from 'react';
import { postService } from '../api/services';

function LikeButton({ postId, initialLikesCount, initialLiked, onLikeUpdate }) {
  const [likesCount, setLikesCount] = useState(initialLikesCount);
  const [liked, setLiked] = useState(initialLiked);
  const [isLiking, setIsLiking] = useState(false);
  const [error, setError] = useState(null);

  const handleLike = async () => {
    if (isLiking) return;

    // Update optimista
    const previousLikesCount = likesCount;
    const previousLiked = liked;
    
    setLiked(!liked);
    setLikesCount(liked ? likesCount - 1 : likesCount + 1);
    setIsLiking(true);
    setError(null);

    try {
      const response = await postService.toggleLike(postId);
      
      // Actualizar con respuesta del servidor
      setLikesCount(response.post.likesCount);
      setLiked(response.post.liked);
      
      // Notificar al padre
      onLikeUpdate?.(postId, response.post.likesCount, response.post.liked);
      
    } catch (err) {
      // Revertir en caso de error
      setLiked(previousLiked);
      setLikesCount(previousLikesCount);
      setError('Error al dar like');
      console.error('Error:', err);
    } finally {
      setIsLiking(false);
    }
  };

  return (
    <div className="like-button-container">
      <button 
        onClick={handleLike}
        disabled={isLiking}
        className={`like-button ${liked ? 'liked' : ''}`}
      >
        {isLiking ? '⏳' : liked ? '❤️' : '🤍'} {likesCount}
      </button>
      {error && <span className="error-text">{error}</span>}
    </div>
  );
}

export default LikeButton;