export const getTierColor = (tier: string) => {
  const clean = (tier || '').toLowerCase();
  if (clean.includes('bronze') || clean.includes('đồng') || clean.includes('dong'))
    return { text: '#9A3412', bg: '#FFEDD5' };
  if (clean.includes('silver') || clean.includes('bạc') || clean.includes('bac'))
    return { text: '#475569', bg: '#F1F5F9' };
  if (clean.includes('gold') || clean.includes('vàng') || clean.includes('vang'))
    return { text: '#CA8A04', bg: '#FEF9C3' };
  if (clean.includes('platinum') || clean.includes('bạch kim') || clean.includes('bach kim'))
    return { text: '#1D4ED8', bg: '#DBEAFE' };
  if (clean.includes('diamond') || clean.includes('kim cương') || clean.includes('kim cuong'))
    return { text: '#6D28D9', bg: '#EDE9FE' };
  if (clean.includes('master') || clean.includes('cao thủ') || clean.includes('cao thu'))
    return { text: '#E11D48', bg: '#FFE4E6' };
  if (clean.includes('legend') || clean.includes('huyền thoại') || clean.includes('huyen thoai'))
    return { text: '#0891B2', bg: '#ECFEFF' };
  return { text: '#1E293B', bg: '#F8FAFC' };
};

export const getLocalizedTierName = (tier: string): string => {
  const clean = (tier || '').toLowerCase();
  if (clean.includes('bronze') || clean.includes('đồng') || clean.includes('dong')) return 'Đồng';
  if (clean.includes('silver') || clean.includes('bạc') || clean.includes('bac')) return 'Bạc';
  if (clean.includes('gold') || clean.includes('vàng') || clean.includes('vang')) return 'Vàng';
  if (clean.includes('platinum') || clean.includes('bạch kim') || clean.includes('bach kim')) return 'Bạch Kim';
  if (clean.includes('diamond') || clean.includes('kim cương') || clean.includes('kim cuong')) return 'Kim Cương';
  if (clean.includes('master') || clean.includes('cao thủ') || clean.includes('cao thu')) return 'Cao Thủ';
  if (clean.includes('legend') || clean.includes('huyền thoại') || clean.includes('huyen thoai')) return 'Huyền Thoại';
  return tier;
};
