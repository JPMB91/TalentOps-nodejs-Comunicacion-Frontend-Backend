import { useState, useEffect } from 'react';
import { postService } from '../api/services';
import Post from './Post';

function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {

    setLoading(true);
    setError(null);
    
    try {
      const data = await postService.getPosts();
      setPosts(data.posts);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al cargar posts');
    } finally {
      setLoading(false);
    }
  };

  const handleLikeUpdate = (postId, newLikesCount, isLiked) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, likesCount: newLikesCount, liked: isLiked }
        : post
    ));
  };

  if (loading) return <div>Cargando posts...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="post-list">
      {posts.length === 0 ? (
        <p>No hay posts disponibles</p>
      ) : (
        posts.map(post => (
          <Post 
            key={post.id} 
            post={post} 
            onLikeUpdate={handleLikeUpdate}
          />
        ))
      )}
    </div>
  );
}

export default PostList;