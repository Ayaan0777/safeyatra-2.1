export const COLORS = {
  primary: '#0A2463',
  primary_light: '#4E6BAA',
  secondary: '#8F9EAF',
  secondary_light: '#D3D9E0',
  accent: '#3E92CC',
  success: '#28A745',
  warning: '#FFC107',
  danger: '#DC3545',
  background: '#F8F9FA',
  surface: '#FFFFFF',
  text_primary: '#212529',
  text_secondary: '#6C757D',
  text_on_primary: '#FFFFFF',
};
export const FONT_SIZES = { xs: 12, sm: 14, md: 16, lg: 20, xl: 24, xxl: 32 };
export const FONT_FAMILIES = {
  body: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  heading: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
};
export const SPACING = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 };
export const BORDER_RADIUS = { sm: 4, md: 8, lg: 16, full: 9999 };
export const SHADOWS = {
  sm: { shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.18, shadowRadius: 1.00, elevation: 1 },
  md: { shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.23, shadowRadius: 2.62, elevation: 4 },
};
const theme = {
  colors: COLORS, fontSizes: FONT_SIZES, fontFamilies: FONT_FAMILIES,
  spacing: SPACING, borderRadius: BORDER_RADIUS, shadows: SHADOWS,
};
export default theme;