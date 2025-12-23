import LikeButton from './LikeButton';

function Post({ post, onLikeUpdate }) {
  return (
    <article className="post">
      <h2>{post.titulo}</h2>
      <p className="post-meta">
        Por {post.autor} | {new Date(post.fechaCreacion).toLocaleDateString()}
      </p>
      <p className="post-content">{post.contenido}</p>
      
      <div className="post-tags">
        {post.etiquetas.map((etiqueta, index) => (
          <span key={index} className="tag">#{etiqueta}</span>
        ))}
      </div>

      <div className="post-footer">
        <span className="views">👁️ {post.visitas} visitas</span>
        <LikeButton 
          postId={post.id}
          initialLikesCount={post.likesCount}
          initialLiked={post.liked}
          onLikeUpdate={onLikeUpdate}
        />
      </div>
    </article>
  );
}

export default Post;