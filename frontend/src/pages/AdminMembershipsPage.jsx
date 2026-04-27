import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../components/AdminLayout';

function AdminMembershipsPage() {
  const navigate = useNavigate();
  const adminKey = localStorage.getItem('adminKey');
  const [memberships, setMemberships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    fetchMemberships();
  }, []);

  const fetchMemberships = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get('http://localhost:5000/admin/memberships', {
        headers: { 'x-admin-key': adminKey },
      });
      setMemberships(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error('Membership fetch error:', err);
      if (err.response?.status === 401) {
        localStorage.removeItem('adminKey');
        navigate('/admin/login');
        return;
      }
      setError('Failed to load membership requests.');
    } finally {
      setLoading(false);
    }
  };

  const filteredMemberships = useMemo(() => {
    let list = [...memberships];
    const search = searchText.trim().toLowerCase();

    if (search) {
      list = list.filter((item) =>
        [item.id, item.customer_name, item.customer_email, item.customer_phone, item.plan_name, item.city, item.state]
          .some((value) => String(value || '').toLowerCase().includes(search))
      );
    }

    if (statusFilter !== 'All') {
      list = list.filter((item) => item.status === statusFilter);
    }

    return list;
  }, [memberships, searchText, statusFilter]);

  const stats = useMemo(() => ({
    total: memberships.length,
    pending: memberships.filter((m) => m.status === 'Pending').length,
    active: memberships.filter((m) => m.status === 'Active').length,
    rejected: memberships.filter((m) => m.status === 'Rejected' || m.status === 'Expired').length,
  }), [memberships]);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/admin/memberships/${id}/status`,
        { status },
        { headers: { 'x-admin-key': adminKey } }
      );
      fetchMemberships();
    } catch (err) {
      console.error('Membership status update error:', err);
      alert('Failed to update membership status');
    }
  };

  return (
    <AdminLayout
      title="Membership Management"
      subtitle="View customer membership requests and activate plans."
      onRefresh={fetchMemberships}
    >
      <div className="admin-stats-grid">
        <Stat title="Total Requests" value={stats.total} />
        <Stat title="Pending" value={stats.pending} />
        <Stat title="Active" value={stats.active} />
        <Stat title="Rejected / Expired" value={stats.rejected} />
      </div>

      <div className="admin-filter-card">
        <input
          className="admin-input"
          placeholder="Search by name, email, phone, plan, city..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <select className="admin-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Active">Active</option>
          <option value="Rejected">Rejected</option>
          <option value="Expired">Expired</option>
        </select>
      </div>

      {loading ? <div className="admin-message">Loading memberships...</div> : null}
      {!loading && error ? <div className="admin-error">{error}</div> : null}
      {!loading && !error && filteredMemberships.length === 0 ? <div className="admin-message">No membership requests found.</div> : null}

      {!loading && !error && filteredMemberships.length > 0 ? (
        <div className="admin-table-card">
          <div className="admin-table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Plan</th>
                  <th>Amount</th>
                  <th>Location</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Dates</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredMemberships.map((item) => (
                  <tr key={item.id}>
                    <td><strong>#{item.id}</strong></td>
                    <td>
                      <strong>{item.customer_name}</strong>
                      <small>{item.customer_email}</small>
                      <small>{item.customer_phone}</small>
                    </td>
                    <td>
                      <strong>{item.plan_name}</strong>
                      <small>{item.validity}</small>
                    </td>
                    <td><strong>₹{Number(item.total || 0).toFixed(2)}</strong></td>
                    <td><small>{item.city || '-'}, {item.state || '-'}</small></td>
                    <td><small>{item.payment_method || 'manual'}</small></td>
                    <td><span className={`admin-status-pill ${item.status}`}>{item.status}</span></td>
                    <td>
                      <small>Created: {formatDate(item.created_at)}</small>
                      <small>Expiry: {formatDate(item.expiry_date)}</small>
                    </td>
                    <td>
                      <select className="admin-select" value={item.status} onChange={(e) => updateStatus(item.id, e.target.value)}>
                        <option value="Pending">Pending</option>
                        <option value="Active">Active</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Expired">Expired</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </AdminLayout>
  );
}

function Stat({ title, value }) {
  return <div className="admin-stat-card"><span>{title}</span><strong>{value}</strong></div>;
}

function formatDate(dateString) {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString();
}

export default AdminMembershipsPage;
