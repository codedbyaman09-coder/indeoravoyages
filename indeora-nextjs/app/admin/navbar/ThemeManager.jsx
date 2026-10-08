'use client';
import { useState, useEffect } from 'react';

const DEFAULT_THEME = {
  colors: {
    background: '#fdfbf7f2', text: '#1c3a32', hover: '#a8762e', active: '#a8762e',
    border: '#d9d8ca', shadow: 'rgba(33,59,40,0.06)',
    btnBackground: 'transparent', btnText: '#1c3a32', btnHoverBg: '#a8762e', btnHoverText: '#ffffff',
    dropdownBg: '#fdfbf7', dropdownText: '#1c3a32', dropdownHoverBg: '#fdfbf7', dropdownHoverText: '#a8762e',
    mobileBg: '#fdfbf7', mobileText: '#1c3a32', mobileHover: '#a8762e'
  },
  typography: {
    fontFamily: '"Playfair Display", serif', navFontFamily: '"DM Sans", sans-serif', fontSize: '14px', fontWeight: '400',
    lineHeight: '1.5', letterSpacing: 'normal', textTransform: 'none',
    desktopFontSize: '14px', mobileFontSize: '16px'
  },
  spacing: {
    paddingTop: '0px', paddingBottom: '0px', paddingLeft: '3%', paddingRight: '3%',
    gap: '22px', logoMargin: '0px', logoPadding: '0px', menuPadding: '25px 28px',
    btnMargin: '0px', btnPadding: '12px 21px', dropdownSpacing: '10px'
  },
  size: {
    height: '86px', minHeight: '86px', logoWidth: 'auto', logoHeight: '55px',
    navItemHeight: 'auto', btnWidth: 'auto', btnHeight: 'auto', dropdownWidth: '320px'
  },
  position: {
    logoPosition: 'center', navPosition: 'left', btnPosition: 'right',
    contentAlign: 'center', containerWidth: '94%', contentMaxWidth: '100%'
  },
  border: { enabled: true, width: '1px', style: 'solid', radius: '48px' },
  shadow: { enabled: true, size: '0 8px', opacity: '32px', blur: '32px', spread: '0px' },
  button: {
    background: 'transparent', text: '#1c3a32', hoverBg: '#a8762e', hoverText: '#ffffff',
    border: 'none', radius: '30px', padding: '12px 21px', fontSize: '14px', fontWeight: '400'
  },
  dropdown: {
    background: '#fdfbf7', text: '#1c3a32', hoverBg: '#fdfbf7', hoverText: '#a8762e',
    border: 'none', radius: '4px', shadow: 'none', width: '320px', padding: '25px 28px'
  },
  mobile: {
    navbarBg: '#fdfbf7f2', menuBg: '#fdfbf7', menuText: '#1c3a32',
    iconColor: '#1c3a32', iconSize: '20px', spacing: '15px', padding: '20px', dropdownStyle: 'accordion'
  },
  logo: {
    url: '/indeora-logo.png', width: 'auto', height: '55px', maxWidth: '100%', maxHeight: '55px',
    margin: '0px', padding: '0px', position: 'center', objectFit: 'contain',
    visibility: 'visible', desktopSettings: 'none', mobileSettings: 'none'
  }
};

const EMPTY_THEME = {
  colors: { background: '', text: '', hover: '', active: '', border: '', shadow: '', btnBackground: '', btnText: '', btnHoverBg: '', btnHoverText: '', dropdownBg: '', dropdownText: '', dropdownHoverBg: '', dropdownHoverText: '', mobileBg: '', mobileText: '', mobileHover: '' },
  typography: { fontFamily: '', navFontFamily: '', fontSize: '', fontWeight: '', lineHeight: '', letterSpacing: '', textTransform: '', desktopFontSize: '', mobileFontSize: '' },
  spacing: { paddingTop: '', paddingBottom: '', paddingLeft: '', paddingRight: '', gap: '', logoMargin: '', logoPadding: '', menuPadding: '', btnMargin: '', btnPadding: '', dropdownSpacing: '' },
  size: { height: '', minHeight: '', logoWidth: '', logoHeight: '', navItemHeight: '', btnWidth: '', btnHeight: '', dropdownWidth: '' },
  position: { logoPosition: '', navPosition: '', btnPosition: '', contentAlign: '', containerWidth: '', contentMaxWidth: '' },
  border: { enabled: true, width: '', style: '', radius: '' },
  shadow: { enabled: true, size: '', opacity: '', blur: '', spread: '' },
  button: { background: '', text: '', hoverBg: '', hoverText: '', border: '', radius: '', padding: '', fontSize: '', fontWeight: '' },
  dropdown: { background: '', text: '', hoverBg: '', hoverText: '', border: '', radius: '', shadow: '', width: '', padding: '' },
  mobile: { navbarBg: '', menuBg: '', menuText: '', iconColor: '', iconSize: '', spacing: '', padding: '', dropdownStyle: '' },
  logo: { url: '', width: '', height: '', maxWidth: '', maxHeight: '', margin: '', padding: '', position: '', objectFit: '', visibility: '', desktopSettings: '', mobileSettings: '' }
};

export default function ThemeManager() {
  const [theme, setTheme] = useState(EMPTY_THEME);
  const [activeTab, setActiveTab] = useState('colors');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/admin/settings?key=navbar_theme')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          try {
            setTheme(JSON.parse(data.data));
          } catch(e) { console.error('Failed to parse theme', e); }
        }
      });
  }, []);

  const handleChange = (section, key, value) => {
    setTheme(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'navbar_theme', value: JSON.stringify(theme) }),
      });
      if (res.ok) alert('Theme saved successfully! Frontend is now updated.');
      else alert('Failed to save theme.');
    } catch (e) {
      alert('Error saving theme.');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (confirm('Are you sure you want to restore the EXACT ORIGINAL Navbar theme? This will clear all custom overrides.')) {
      setSaving(true);
      try {
        const res = await fetch('/api/admin/settings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ key: 'navbar_theme', value: '' }),
        });
        if (res.ok) {
          setTheme(EMPTY_THEME);
          alert('Theme restored to ORIGINAL DESIGN successfully!');
        } else {
          alert('Failed to reset theme.');
        }
      } catch (e) {
        alert('Error resetting theme.');
      } finally {
        setSaving(false);
      }
    }
  };

  const tabs = [
    { id: 'colors', label: 'Colors' },
    { id: 'typography', label: 'Typography' },
    { id: 'spacing', label: 'Spacing' },
    { id: 'size', label: 'Size' },
    { id: 'border', label: 'Border & Shadow' },
    { id: 'button', label: 'Button' },
    { id: 'dropdown', label: 'Dropdown' },
    { id: 'mobile', label: 'Mobile' },
    { id: 'logo', label: 'Logo' }
  ];

  const renderInput = (section, key, label, type = "text") => {
    let currentValue = theme[section]?.[key];
    const defaultValue = DEFAULT_THEME[section]?.[key] || '';
    
    // If there's no saved value yet, we show the defaultValue
    const displayValue = (currentValue === undefined || currentValue === '') ? defaultValue : currentValue;
    
    // For HTML5 color picker, value must be 7 chars starting with #
    let colorPickerValue = '#000000';
    if (displayValue && displayValue.startsWith('#')) {
      colorPickerValue = displayValue.slice(0, 7);
    }
    
    return (
      <div className="flex flex-col mb-4">
        <label className="text-sm font-medium text-gray-700 mb-1">{label}</label>
        <div className="flex gap-2">
          {type === 'color' && (
            <input 
              type="color" 
              value={colorPickerValue}
              onChange={(e) => handleChange(section, key, e.target.value)}
              className="w-10 h-10 p-1 border rounded"
            />
          )}
          <input 
            type={type === 'color' ? 'text' : type}
            value={displayValue}
            onChange={(e) => handleChange(section, key, e.target.value)}
            placeholder={`e.g. ${defaultValue}`}
            className="flex-1 px-3 py-2 border rounded focus:ring-1 focus:ring-blue-500 text-sm"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-800">Complete Theme Management</h3>
          <p className="text-gray-500 text-sm">Control every design aspect of the Navbar dynamically.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleReset} className="px-4 py-2 bg-red-50 text-red-600 font-semibold rounded-lg hover:bg-red-100 transition">
            RESET THEME
          </button>
          <button onClick={handleSave} disabled={saving} className="px-6 py-2 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition">
            {saving ? 'Saving...' : 'SAVE THEME'}
          </button>
        </div>
      </div>

      <div className="flex border-b mb-6 overflow-x-auto">
        {tabs.map(t => (
          <button 
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-4 py-2 text-sm font-medium whitespace-nowrap border-b-2 transition ${activeTab === t.id ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeTab === 'colors' && (
          <>
            {renderInput('colors', 'background', 'Navbar Background', 'color')}
            {renderInput('colors', 'text', 'Navbar Text', 'color')}
            {renderInput('colors', 'hover', 'Navbar Hover Text', 'color')}
            {renderInput('colors', 'active', 'Navbar Active Text', 'color')}
            {renderInput('colors', 'border', 'Navbar Border', 'color')}
            {renderInput('colors', 'shadow', 'Navbar Shadow', 'color')}
          </>
        )}
        {activeTab === 'typography' && (
          <>
            {renderInput('typography', 'fontFamily', 'Main Font Family')}
            {renderInput('typography', 'navFontFamily', 'Navigation Font Family')}
            {renderInput('typography', 'desktopFontSize', 'Desktop Font Size')}
            {renderInput('typography', 'fontWeight', 'Font Weight')}
            {renderInput('typography', 'letterSpacing', 'Letter Spacing')}
            {renderInput('typography', 'textTransform', 'Text Transform')}
          </>
        )}
        {activeTab === 'spacing' && (
          <>
            {renderInput('spacing', 'paddingTop', 'Padding Top')}
            {renderInput('spacing', 'paddingBottom', 'Padding Bottom')}
            {renderInput('spacing', 'paddingLeft', 'Padding Left')}
            {renderInput('spacing', 'paddingRight', 'Padding Right')}
            {renderInput('spacing', 'gap', 'Navigation Gap')}
            {renderInput('spacing', 'logoMargin', 'Logo Margin')}
          </>
        )}
        {activeTab === 'size' && (
          <>
            {renderInput('size', 'height', 'Navbar Height')}
            {renderInput('size', 'minHeight', 'Minimum Height')}
            {renderInput('size', 'logoWidth', 'Logo Width')}
            {renderInput('size', 'logoHeight', 'Logo Height')}
            {renderInput('size', 'btnWidth', 'Button Width')}
            {renderInput('size', 'btnHeight', 'Button Height')}
          </>
        )}
        {activeTab === 'border' && (
          <>
            {renderInput('border', 'width', 'Border Width')}
            {renderInput('border', 'style', 'Border Style')}
            {renderInput('border', 'radius', 'Border Radius')}
            {renderInput('shadow', 'size', 'Shadow Size')}
            {renderInput('shadow', 'blur', 'Shadow Blur')}
            {renderInput('shadow', 'spread', 'Shadow Spread')}
          </>
        )}
        {activeTab === 'button' && (
          <>
            {renderInput('button', 'background', 'Background Color', 'color')}
            {renderInput('button', 'text', 'Text Color', 'color')}
            {renderInput('button', 'hoverBg', 'Hover Background', 'color')}
            {renderInput('button', 'hoverText', 'Hover Text', 'color')}
            {renderInput('button', 'radius', 'Border Radius')}
            {renderInput('button', 'padding', 'Padding')}
          </>
        )}
        {activeTab === 'dropdown' && (
          <>
            {renderInput('dropdown', 'background', 'Background Color', 'color')}
            {renderInput('dropdown', 'text', 'Text Color', 'color')}
            {renderInput('dropdown', 'hoverBg', 'Hover Background', 'color')}
            {renderInput('dropdown', 'hoverText', 'Hover Text', 'color')}
            {renderInput('dropdown', 'width', 'Width')}
            {renderInput('dropdown', 'padding', 'Padding')}
          </>
        )}
        {activeTab === 'mobile' && (
          <>
            {renderInput('mobile', 'navbarBg', 'Mobile Navbar Bg', 'color')}
            {renderInput('mobile', 'menuBg', 'Mobile Menu Bg', 'color')}
            {renderInput('mobile', 'menuText', 'Mobile Menu Text', 'color')}
            {renderInput('typography', 'mobileFontSize', 'Mobile Font Size')}
            {renderInput('mobile', 'padding', 'Mobile Padding')}
          </>
        )}
        {activeTab === 'logo' && (
          <>
            {renderInput('logo', 'width', 'Logo Width')}
            {renderInput('logo', 'height', 'Logo Height')}
            {renderInput('logo', 'maxWidth', 'Max Width')}
            {renderInput('logo', 'objectFit', 'Object Fit')}
            {renderInput('logo', 'visibility', 'Visibility (visible/hidden)')}
            {renderInput('logo', 'margin', 'Margin')}
          </>
        )}
      </div>
      
      {/* Live Preview */}
      <div className="mt-8 pt-6 border-t border-gray-100">
        <h4 className="text-md font-semibold text-gray-700 mb-4">Live Preview Overview</h4>
        <div 
          className="p-6 rounded-lg transition-all" 
          style={{
            backgroundColor: theme.colors.background || '#fdfbf7',
            color: theme.colors.text || '#1c3a32',
            border: `${theme.border.width || '1px'} ${theme.border.style || 'solid'} ${theme.colors.border || '#d9d8ca'}`,
            borderRadius: theme.border.radius || '48px',
            fontFamily: theme.typography.fontFamily || 'inherit',
          }}
        >
          <div className="flex justify-between items-center" style={{ gap: theme.spacing.gap || '22px' }}>
            <span style={{ fontSize: theme.typography.desktopFontSize || '14px', letterSpacing: theme.typography.letterSpacing }}>
              Sample Link
            </span>
            <span style={{ 
              fontWeight: 'bold', 
              width: theme.logo.width || 'auto',
              height: theme.logo.height || 'auto'
            }}>
              YOUR LOGO
            </span>
            <span style={{
              backgroundColor: theme.button.background || 'transparent',
              color: theme.button.text || '#1c3a32',
              padding: theme.button.padding || '12px 21px',
              borderRadius: theme.button.radius || '30px'
            }}>
              Sample Button
            </span>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-2">Note: To see the complete actual Navbar, click SAVE THEME and refresh the frontend page.</p>
      </div>
    </div>
  );
}
