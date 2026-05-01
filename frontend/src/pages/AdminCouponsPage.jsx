import { useEffect, useState } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';
import './AdminCouponsPage.css';

const API = 'http://localhost:5000';

const emptyForm = {
  code: '',
  type: 'percentage',
  value: '',
  min_order: '',
  max_discount: '',
  category: '',
  product_id: '',
  expiry_date: '',
};

function AdminCouponsPage() {
  const adminKey = localStorage.getItem('adminKey');
  const [form, setForm] = useState(emptyForm);
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchCoupons();
  }, []);

  const fetchCoupons = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/admin/coupons`, {
        headers: { 'x-admin-key': adminKey },
      });
      setCoupons(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error('Fetch coupons error:', err);
      alert('Coupons load failed');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const createCoupon = async (e) => {
    e.preventDefault();

    if (!form.code.trim()) {
      alert('Coupon code required');
      return;
    }

    if (!form.value) {
      alert('Discount value required');
      return;
    }

    try {
      setSaving(true);

      await axios.post(`${API}/admin/coupons`, form, {
        headers: { 'x-admin-key': adminKey },
      });

      alert('Coupon created successfully');
      setForm(emptyForm);
      fetchCoupons();
    } catch (err) {
      console.error('Create coupon error:', err);
      alert(err.response?.data?.message || 'Coupon create failed');
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = async (coupon) => {
    try {
      await axios.put(
        `${API}/admin/coupons/${coupon.id}/status`,
        { is_active: !coupon.is_active },
        { headers: { 'x-admin-key': adminKey } }
      );

      fetchCoupons();
    } catch (err) {
      console.error('Coupon status error:', err);
      alert('Status update failed');
    }
  };

  const deleteCoupon = async (id) => {
    if (!window.confirm('Delete this coupon?')) return;

    try {
      await axios.delete(`${API}/admin/coupons/${id}`, {
        headers: { 'x-admin-key': adminKey },
      });

      fetchCoupons();
    } catch (err) {
      console.error('Coupon delete error:', err);
      alert('Delete failed');
    }
  };

  return (
    <AdminLayout
      title="Coupon Management"
      subtitle="Create, track, activate and apply coupons category-wise or product-wise."
      onRefresh={fetchCoupons}
    >
      <div className="coupon-card">
        <h2>Create New Coupon</h2>

        <form className="coupon-form" onSubmit={createCoupon}>
          <input name="code" value={form.code} onChange={handleChange} placeholder="Coupon Code e.g. OVI10" />

          <select name="type" value={form.type} onChange={handleChange}>
            <option value="percentage">Percentage %</option>
            <option value="flat">Flat ₹</option>
          </select>

          <input name="value" value={form.value} onChange={handleChange} placeholder="Value e.g. 10" />
          <input name="min_order" value={form.min_order} onChange={handleChange} placeholder="Min Order e.g. 499" />
          <input name="max_discount" value={form.max_discount} onChange={handleChange} placeholder="Max Discount e.g. 100" />
          <input name="category" value={form.category} onChange={handleChange} placeholder="Category e.g. Masala" />
          <input name="product_id" value={form.product_id} onChange={handleChange} placeholder="Product ID optional" />
          <input name="expiry_date" type="date" value={form.expiry_date} onChange={handleChange} />

          <button type="submit" disabled={saving}>
            {saving ? 'Creating...' : 'Create Coupon'}
          </button>
        </form>
      </div>

      <div className="coupon-card">
        <h2>All Coupons</h2>

        {loading ? (
          <p>Loading coupons...</p>
        ) : coupons.length === 0 ? (
          <p>No coupons created yet.</p>
        ) : (
          <div className="coupon-list">
            {coupons.map((c) => (
              <div className="coupon-row" key={c.id}>
                <div>
                  <strong>{c.code}</strong>
                  <span>{c.type === 'percentage' ? `${c.value}% OFF` : `₹${c.value} OFF`}</span>
                </div>

                <div>Min ₹{c.min_order || 0}</div>
                <div>Max ₹{c.max_discount || 0}</div>
                <div>{c.category || 'All Categories'}</div>
                <div>{c.product_id ? `Product #${c.product_id}` : 'All Products'}</div>
                <div>{c.expiry_date ? String(c.expiry_date).slice(0, 10) : 'No Expiry'}</div>

                <button type="button" onClick={() => toggleStatus(c)}>
                  {c.is_active ? 'Active' : 'Inactive'}
                </button>

                <button type="button" className="delete" onClick={() => deleteCoupon(c.id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

export default AdminCouponsPage;