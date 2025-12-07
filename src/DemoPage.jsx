import React, { useState } from 'react';
import React18Demo from './examples/React18Examples';
import React19Demo from './examples/React19Examples';
import ServerComponentsInfo from './examples/ServerComponentsInfo';

/**
 * React 18 ve 19 Özelliklerini Gösteren Ana Demo Sayfası
 */
export default function DemoPage() {
  const [activeSection, setActiveSection] = useState('react18');
  
  const sections = [
    { id: 'react18', label: 'React 18 Özellikleri', component: React18Demo },
    { id: 'react19', label: 'React 19 Özellikleri', component: React19Demo },
    { id: 'rsc', label: 'Server Components', component: ServerComponentsInfo },
  ];
  
  const ActiveComponent = sections.find(s => s.id === activeSection)?.component || React18Demo;
  
  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      {/* Navigation */}
      <nav style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '20px',
        color: 'white',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ margin: '0 0 20px 0', fontSize: '28px' }}>
            React 18 & 19 Özellikleri Demo
          </h1>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                style={{
                  padding: '10px 20px',
                  border: 'none',
                  background: activeSection === section.id 
                    ? 'rgba(255,255,255,0.3)' 
                    : 'rgba(255,255,255,0.1)',
                  color: 'white',
                  cursor: 'pointer',
                  borderRadius: '8px',
                  fontWeight: activeSection === section.id ? 'bold' : 'normal',
                  transition: 'all 0.3s',
                  border: activeSection === section.id 
                    ? '2px solid white' 
                    : '2px solid transparent'
                }}
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>
      </nav>
      
      {/* Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        <ActiveComponent />
      </div>
      
      {/* Footer */}
      <footer style={{
        background: '#333',
        color: 'white',
        padding: '30px 20px',
        textAlign: 'center',
        marginTop: '50px'
      }}>
        <p>
          📚 Detaylı dokümantasyon için <code>REACT_18_19_OZELLIKLERI.md</code> dosyasına bakın
        </p>
        <p style={{ marginTop: '10px', opacity: 0.8 }}>
          React 18 (Mart 2022) | React 19 (Aralık 2023) | Server Components (2020-2024)
        </p>
      </footer>
    </div>
  );
}
