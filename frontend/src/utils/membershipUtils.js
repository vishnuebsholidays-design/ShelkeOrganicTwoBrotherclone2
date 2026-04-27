import axios from 'axios';

export const getPlanColor = (planId) => {
  if (planId === 'silver') return '#c0c0c0';
  if (planId === 'gold') return '#d4af37';
  if (planId === 'platinum') return '#7f5af0';
  return '#2f5d3a';
};

export const calculateDiscount = (amount, discountPercent) => {
  return Math.round((Number(amount || 0) * Number(discountPercent || 0)) / 100);
};

export const getActiveMembership = async (email) => {
  if (!email) {
    return {
      hasMembership: false,
      discountPercent: 0,
      membership: null,
    };
  }

  const res = await axios.get(
    `http://localhost:5000/customer/active-membership/${email}`
  );

  return {
    hasMembership: res.data?.hasMembership || false,
    discountPercent: Number(res.data?.discountPercent || 0),
    membership: res.data?.membership || res.data?.plan || null,
  };
};