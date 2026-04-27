import './AdminVideosPage.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';

const emptyForm = {
  title: '',
  subtitle: '',
  video_url: '',
  thumbnail_url: '',
  product_id: '',
  product_name: '',
  product_price: '',
  product_image: '',
  product_link: '',
  sort_order: 0,
  is_active: true,
};

function AdminVideosPage() {
  const [videos, setVideos] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  const adminKey = localStorage.getItem('adminKey');

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      setLoading(true);

      const res = await axios.get('http://localhost:5000/admin/watch-videos', {
        headers: { 'x-admin-key': adminKey },
      });

      setVideos(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error('Fetch videos error:', error);
      alert('Failed to load videos');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(
          `http://localhost:5000/admin/watch-videos/${editingId}`,
          formData,
          { headers: { 'x-admin-key': adminKey } }
        );
      } else {
        await axios.post('http://localhost:5000/admin/watch-videos', formData, {
          headers: { 'x-admin-key': adminKey },
        });
      }

      resetForm();
      fetchVideos();
    } catch (error) {
      console.error('Save video error:', error);
      alert(error.response?.data?.error || 'Failed to save video');
    }
  };

  const handleEdit = (video) => {
    setEditingId(video.id);
    setFormData({
      title: video.title || '',
      subtitle: video.subtitle || '',
      video_url: video.video_url || '',
      thumbnail_url: video.thumbnail_url || '',
      product_id: video.product_id || '',
      product_name: video.product_name || '',
      product_price: video.product_price || '',
      product_image: video.product_image || '',
      product_link: video.product_link || '',
      sort_order: video.sort_order || 0,
      is_active: Number(video.is_active) === 1,
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    const ok = window.confirm('Delete this video?');

    if (!ok) return;

    try {
      await axios.delete(`http://localhost:5000/admin/watch-videos/${id}`, {
        headers: { 'x-admin-key': adminKey },
      });

      fetchVideos();
    } catch (error) {
      console.error('Delete video error:', error);
      alert('Failed to delete video');
    }
  };

  return (
    <AdminLayout
      title="Watch & Shop Videos"
      subtitle="Add, edit, delete videos and connect products with each video."
    >
      <div className="admin-video-page">
        <form className="admin-video-form-card" onSubmit={handleSubmit}>
          <div className="admin-video-form-head">
            <h2>{editingId ? 'Edit Video' : 'Add New Video'}</h2>

            {editingId && (
              <button type="button" onClick={resetForm} className="video-cancel-btn">
                Cancel Edit
              </button>
            )}
          </div>

          <div className="admin-video-form-grid">
            <div className="video-field">
              <label>Video Title</label>
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="video-field">
              <label>Subtitle</label>
              <input
                name="subtitle"
                value={formData.subtitle}
                onChange={handleChange}
              />
            </div>

            <div className="video-field video-field--full">
              <label>Video URL</label>
              <input
                name="video_url"
                value={formData.video_url}
                onChange={handleChange}
                placeholder="YouTube / Instagram / video link"
                required
              />
            </div>

            <div className="video-field video-field--full">
              <label>Thumbnail Image URL</label>
              <input
                name="thumbnail_url"
                value={formData.thumbnail_url}
                onChange={handleChange}
                placeholder="Image URL"
              />
            </div>

            <div className="video-field">
              <label>Product ID</label>
              <input
                name="product_id"
                value={formData.product_id}
                onChange={handleChange}
              />
            </div>

            <div className="video-field">
              <label>Product Name</label>
              <input
                name="product_name"
                value={formData.product_name}
                onChange={handleChange}
              />
            </div>

            <div className="video-field">
              <label>Product Price</label>
              <input
                name="product_price"
                type="number"
                value={formData.product_price}
                onChange={handleChange}
              />
            </div>

            <div className="video-field">
              <label>Sort Order</label>
              <input
                name="sort_order"
                type="number"
                value={formData.sort_order}
                onChange={handleChange}
              />
            </div>

            <div className="video-field video-field--full">
              <label>Product Image URL</label>
              <input
                name="product_image"
                value={formData.product_image}
                onChange={handleChange}
              />
            </div>

            <div className="video-field video-field--full">
              <label>Product Link</label>
              <input
                name="product_link"
                value={formData.product_link}
                onChange={handleChange}
                placeholder="/product/1 or /shop"
              />
            </div>

            <label className="video-check">
              <input
                type="checkbox"
                name="is_active"
                checked={formData.is_active}
                onChange={handleChange}
              />
              Active on website
            </label>
          </div>

          <button className="video-save-btn" type="submit">
            {editingId ? 'Update Video' : 'Add Video'}
          </button>
        </form>

        <div className="admin-video-list-card">
          <div className="admin-video-list-head">
            <h2>All Videos</h2>
            <button onClick={fetchVideos}>Refresh</button>
          </div>

          {loading ? (
            <div className="video-message">Loading videos...</div>
          ) : videos.length === 0 ? (
            <div className="video-message">No videos added yet.</div>
          ) : (
            <div className="video-table-scroll">
              <table className="video-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Preview</th>
                    <th>Video</th>
                    <th>Product</th>
                    <th>Sort</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {videos.map((video) => (
                    <tr key={video.id}>
                      <td>#{video.id}</td>

                      <td>
                        <div className="video-preview">
                          {video.thumbnail_url ? (
                            <img src={video.thumbnail_url} alt={video.title} />
                          ) : (
                            <span>No Image</span>
                          )}
                        </div>
                      </td>

                      <td>
                        <strong>{video.title}</strong>
                        <span>{video.subtitle || '-'}</span>
                      </td>

                      <td>
                        <strong>{video.product_name || '-'}</strong>
                        <span>₹{Number(video.product_price || 0).toFixed(0)}</span>
                      </td>

                      <td>{video.sort_order}</td>

                      <td>
                        <span className={Number(video.is_active) === 1 ? 'video-active' : 'video-inactive'}>
                          {Number(video.is_active) === 1 ? 'Active' : 'Hidden'}
                        </span>
                      </td>

                      <td>
                        <div className="video-actions">
                          <button onClick={() => handleEdit(video)}>Edit</button>
                          <button onClick={() => handleDelete(video.id)} className="delete">
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminVideosPage;