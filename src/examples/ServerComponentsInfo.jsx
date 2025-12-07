import React from 'react';

/**
 * React Server Components Hakkında Bilgilendirme Component'i
 * 
 * Not: Bu bir Client Component'tir çünkü interaktif özellikler içerir.
 * Gerçek Server Components sadece Next.js, Remix gibi framework'lerde çalışır.
 */

export default function ServerComponentsInfo() {
  const [activeTab, setActiveTab] = React.useState('what');
  
  const tabs = [
    { id: 'what', label: 'Ne?', content: WhatIsRSC },
    { id: 'when', label: 'Ne Zaman?', content: WhenRSC },
    { id: 'why', label: 'Neden?', content: WhyRSC },
    { id: 'how', label: 'Nasıl?', content: HowRSC },
  ];
  
  const ActiveContent = tabs.find(tab => tab.id === activeTab)?.content || WhatIsRSC;
  
  return (
    <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
      <h1>React Server Components (RSC) Rehberi</h1>
      
      <div style={{ 
        display: 'flex', 
        gap: '10px', 
        marginBottom: '20px',
        borderBottom: '2px solid #ccc',
        paddingBottom: '10px'
      }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '10px 20px',
              border: 'none',
              background: activeTab === tab.id ? '#007bff' : '#f0f0f0',
              color: activeTab === tab.id ? 'white' : 'black',
              cursor: 'pointer',
              borderRadius: '5px',
              fontWeight: activeTab === tab.id ? 'bold' : 'normal'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      <div style={{ 
        background: '#f9f9f9', 
        padding: '20px', 
        borderRadius: '8px',
        minHeight: '400px'
      }}>
        <ActiveContent />
      </div>
      
      <div style={{ marginTop: '30px', padding: '20px', background: '#e7f3ff', borderRadius: '8px' }}>
        <h3>⚠️ Önemli Notlar:</h3>
        <ul>
          <li>Server Components şu anda sadece <strong>Next.js 13+</strong>, <strong>Remix</strong> gibi framework'lerde tam olarak destekleniyor</li>
          <li>Create React App ile doğrudan kullanılamaz</li>
          <li>Server Components sunucuda çalışır ve client'a JavaScript göndermez</li>
          <li>Client Component'ler için <code>'use client'</code> direktifi kullanılır</li>
        </ul>
      </div>
    </div>
  );
}

function WhatIsRSC() {
  return (
    <div>
      <h2>React Server Components Nedir?</h2>
      <p>
        <strong>React Server Components (RSC)</strong>, React'in sunucu tarafında çalışan 
        ve client'a JavaScript bundle'ı göndermeyen bir component türüdür.
      </p>
      
      <h3>Özellikler:</h3>
      <ul>
        <li>✅ <strong>Sunucuda Render:</strong> Component'ler sunucuda render edilir</li>
        <li>✅ <strong>Zero JavaScript:</strong> Client'a JS gönderilmez (daha küçük bundle)</li>
        <li>✅ <strong>Doğrudan Veri Erişimi:</strong> Veritabanı, API'lere doğrudan erişim</li>
        <li>✅ <strong>Güvenlik:</strong> API key'ler client'a gönderilmez</li>
        <li>✅ <strong>Performans:</strong> Daha hızlı initial load</li>
      </ul>
      
      <h3>Server Component vs Client Component:</h3>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '20px',
        marginTop: '20px'
      }}>
        <div style={{ padding: '15px', background: 'white', borderRadius: '5px' }}>
          <h4>Server Component</h4>
          <ul style={{ textAlign: 'left' }}>
            <li>✅ async/await</li>
            <li>✅ Veritabanı sorguları</li>
            <li>✅ Server API'ler</li>
            <li>❌ useState, useEffect</li>
            <li>❌ Event handler'lar</li>
            <li>❌ Browser API'leri</li>
          </ul>
        </div>
        <div style={{ padding: '15px', background: 'white', borderRadius: '5px' }}>
          <h4>Client Component</h4>
          <ul style={{ textAlign: 'left' }}>
            <li>✅ useState, useEffect</li>
            <li>✅ Event handler'lar</li>
            <li>✅ Browser API'leri</li>
            <li>✅ Interaktif özellikler</li>
            <li>❌ async/await (render'da)</li>
            <li>❌ Doğrudan veritabanı</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function WhenRSC() {
  return (
    <div>
      <h2>Ne Zaman Çıktı?</h2>
      
      <div style={{ 
        background: 'white', 
        padding: '20px', 
        borderRadius: '5px',
        marginTop: '20px'
      }}>
        <h3>📅 Zaman Çizelgesi:</h3>
        <ul style={{ lineHeight: '2' }}>
          <li>
            <strong>Aralık 2020:</strong> React Team tarafından ilk duyuru ve RFC yayınlandı
          </li>
          <li>
            <strong>2020-2023:</strong> Deneysel aşama, test ve geliştirme
          </li>
          <li>
            <strong>Kasım 2022:</strong> Next.js 13 ile App Router'da production-ready hale geldi
          </li>
          <li>
            <strong>2023:</strong> React 18'de temel altyapı hazırlandı (Suspense, Streaming SSR)
          </li>
          <li>
            <strong>2024:</strong> React 19 ile daha iyi entegrasyon ve stabilite
          </li>
        </ul>
      </div>
      
      <div style={{ 
        marginTop: '30px',
        padding: '15px',
        background: '#fff3cd',
        borderRadius: '5px',
        border: '1px solid #ffc107'
      }}>
        <strong>💡 Önemli:</strong> Server Components hala gelişim aşamasında. 
        En stabil kullanım Next.js 13+ App Router ile mümkün.
      </div>
    </div>
  );
}

function WhyRSC() {
  return (
    <div>
      <h2>Neden Server Components?</h2>
      
      <h3>🎯 Avantajlar:</h3>
      <div style={{ display: 'grid', gap: '15px', marginTop: '20px' }}>
        <div style={{ padding: '15px', background: 'white', borderRadius: '5px' }}>
          <h4>1. Daha Küçük Bundle Size</h4>
          <p>Server Component'ler client'a JavaScript göndermez. 
          Bu, bundle size'ın önemli ölçüde azalması anlamına gelir.</p>
        </div>
        
        <div style={{ padding: '15px', background: 'white', borderRadius: '5px' }}>
          <h4>2. Daha Hızlı Initial Load</h4>
          <p>Daha az JavaScript indirildiği için sayfa daha hızlı yüklenir.</p>
        </div>
        
        <div style={{ padding: '15px', background: 'white', borderRadius: '5px' }}>
          <h4>3. Güvenlik</h4>
          <p>API key'ler, veritabanı şifreleri ve diğer hassas bilgiler 
          client'a gönderilmez. Sadece sunucuda kalır.</p>
        </div>
        
        <div style={{ padding: '15px', background: 'white', borderRadius: '5px' }}>
          <h4>4. SEO İyileştirmesi</h4>
          <p>Server-side rendering ile arama motorları içeriği daha iyi indexler.</p>
        </div>
        
        <div style={{ padding: '15px', background: 'white', borderRadius: '5px' }}>
          <h4>5. Doğrudan Veri Erişimi</h4>
          <p>Client-side API çağrılarına gerek kalmadan doğrudan veritabanına erişim.</p>
        </div>
      </div>
      
      <h3 style={{ marginTop: '30px' }}>⚠️ Dezavantajlar:</h3>
      <ul>
        <li>Framework bağımlılığı (Next.js, Remix vb.)</li>
        <li>Öğrenme eğrisi - yeni bir paradigma</li>
        <li>Server/Client component ayrımını yönetmek karmaşık olabilir</li>
      </ul>
    </div>
  );
}

function HowRSC() {
  return (
    <div>
      <h2>Nasıl Kullanılır?</h2>
      
      <h3>Next.js 13+ App Router Örneği:</h3>
      
      <div style={{ 
        background: '#1e1e1e', 
        color: '#d4d4d4',
        padding: '20px',
        borderRadius: '5px',
        marginTop: '20px',
        fontFamily: 'monospace',
        overflow: 'auto'
      }}>
        <div style={{ marginBottom: '20px' }}>
          <p style={{ color: '#4ec9b0' }}>// app/products/page.js</p>
          <p style={{ color: '#569cd6' }}>async function</p> 
          <span style={{ color: '#dcdcaa' }}> ProductsPage</span>
          <span>() {'{'}</span>
          <br />
          <span style={{ color: '#569cd6' }}>  const</span> 
          <span> products = </span>
          <span style={{ color: '#569cd6' }}>await</span>
          <span> fetch(</span>
          <span style={{ color: '#ce9178' }}>'https://api.example.com/products'</span>
          <span>);</span>
          <br />
          <span style={{ color: '#569cd6' }}>  const</span> 
          <span> data = </span>
          <span style={{ color: '#569cd6' }}>await</span>
          <span> products.json();</span>
          <br />
          <br />
          <span style={{ color: '#569cd6' }}>  return</span> 
          <span> (</span>
          <br />
          <span>    {'<div>'}</span>
          <br />
          <span>      {'{'}data.map(product {'=>'} (</span>
          <br />
          <span>        {'<ProductCard'} key={'{'}product.id{'}'} product={'{'}product{'}'} /{'>'}</span>
          <br />
          <span>      )){'}'}</span>
          <br />
          <span>    {'</div>'}</span>
          <br />
          <span>  );</span>
          <br />
          <span>{'}'}</span>
        </div>
        
        <div style={{ marginTop: '30px' }}>
          <p style={{ color: '#4ec9b0' }}>// app/components/ProductCard.jsx</p>
          <p style={{ color: '#ce9178' }}>'use client'</p>
          <span style={{ color: '#569cd6' }}>;</span>
          <br />
          <br />
          <span style={{ color: '#569cd6' }}>import</span> 
          <span> {'{'} useState {'}'} </span>
          <span style={{ color: '#569cd6' }}>from</span> 
          <span style={{ color: '#ce9178' }}> 'react'</span>
          <span>;</span>
          <br />
          <br />
          <span style={{ color: '#569cd6' }}>function</span> 
          <span style={{ color: '#dcdcaa' }}> ProductCard</span>
          <span>({'{'} product {'}'}) {'{'}</span>
          <br />
          <span style={{ color: '#569cd6' }}>  const</span> 
          <span> [liked, setLiked] = </span>
          <span style={{ color: '#4ec9b0' }}>useState</span>
          <span>(</span>
          <span style={{ color: '#569cd6' }}>false</span>
          <span>);</span>
          <br />
          <br />
          <span style={{ color: '#569cd6' }}>  return</span> 
          <span> (</span>
          <br />
          <span>    {'<div>'}</span>
          <br />
          <span>      {'<h2>'} {'{'}product.name{'}'} {'</h2>'}</span>
          <br />
          <span>      {'<button'} onClick={'{() =>'} setLiked(!liked){'}'} {'>'}</span>
          <br />
          <span>        {'{'}liked ? '❤️' : '🤍'}{'}'}</span>
          <br />
          <span>      {'</button>'}</span>
          <br />
          <span>    {'</div>'}</span>
          <br />
          <span>  );</span>
          <br />
          <span>{'}'}</span>
        </div>
      </div>
      
      <div style={{ 
        marginTop: '30px',
        padding: '15px',
        background: '#e7f3ff',
        borderRadius: '5px'
      }}>
        <h4>📝 Önemli Noktalar:</h4>
        <ul>
          <li><strong>Server Component (varsayılan):</strong> Next.js App Router'da varsayılan olarak tüm component'ler server component'tir</li>
          <li><strong>Client Component:</strong> <code>'use client'</code> direktifi ile işaretlenir</li>
          <li><strong>Karma Kullanım:</strong> Server Component'ler içinde Client Component'ler kullanılabilir</li>
          <li><strong>Veri Fetching:</strong> Server Component'lerde doğrudan async/await kullanılabilir</li>
        </ul>
      </div>
    </div>
  );
}
