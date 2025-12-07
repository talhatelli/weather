import React, { useState, useTransition, useDeferredValue, useId } from 'react';

/**
 * React 18 Özelliklerini Gösteren Örnek Component'ler
 */

// 1. useId Hook Örneği
export function FormWithId() {
  const emailId = useId();
  const passwordId = useId();
  
  return (
    <form>
      <label htmlFor={emailId}>Email:</label>
      <input id={emailId} type="email" />
      
      <label htmlFor={passwordId}>Şifre:</label>
      <input id={passwordId} type="password" />
    </form>
  );
}

// 2. useTransition Hook Örneği
export function SearchWithTransition() {
  const [input, setInput] = useState('');
  const [results, setResults] = useState([]);
  const [isPending, startTransition] = useTransition();
  
  const largeList = Array.from({ length: 10000 }, (_, i) => `Öğe ${i + 1}`);
  
  const handleChange = (e) => {
    setInput(e.target.value); // Acil güncelleme - hemen görünür
    
    startTransition(() => {
      // Acil olmayan güncelleme - öncelik düşük
      const filtered = largeList.filter(item => 
        item.toLowerCase().includes(e.target.value.toLowerCase())
      );
      setResults(filtered);
    });
  };
  
  return (
    <div style={{ padding: '20px' }}>
      <h2>useTransition Örneği</h2>
      <input 
        value={input} 
        onChange={handleChange}
        placeholder="Ara..."
        style={{ padding: '10px', width: '300px' }}
      />
      {isPending && <p>Yükleniyor...</p>}
      <ul style={{ maxHeight: '300px', overflow: 'auto' }}>
        {results.slice(0, 50).map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

// 3. useDeferredValue Hook Örneği
export function DeferredValueExample() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  
  const expensiveResults = React.useMemo(() => {
    if (!deferredQuery) return [];
    // Pahalı hesaplama simülasyonu
    return Array.from({ length: 100 }, (_, i) => 
      `Sonuç ${i + 1} için "${deferredQuery}"`
    );
  }, [deferredQuery]);
  
  return (
    <div style={{ padding: '20px' }}>
      <h2>useDeferredValue Örneği</h2>
      <input 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Arama yapın..."
        style={{ padding: '10px', width: '300px' }}
      />
      <div>
        <p>Güncel sorgu: {query}</p>
        <p>Ertelenmiş sorgu: {deferredQuery}</p>
        <ul>
          {expensiveResults.slice(0, 10).map((result, index) => (
            <li key={index}>{result}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// 4. Automatic Batching Örneği
export function BatchingExample() {
  const [count, setCount] = useState(0);
  const [flag, setFlag] = useState(false);
  const [renderCount, setRenderCount] = useState(0);
  
  React.useEffect(() => {
    setRenderCount(prev => prev + 1);
  });
  
  const handleClick = () => {
    // React 18'de bu iki güncelleme otomatik olarak batch'lenir
    // Sadece 1 kez render olur
    setCount(c => c + 1);
    setFlag(f => !f);
  };
  
  return (
    <div style={{ padding: '20px' }}>
      <h2>Automatic Batching Örneği</h2>
      <p>Count: {count}</p>
      <p>Flag: {flag ? 'True' : 'False'}</p>
      <p>Render Sayısı: {renderCount}</p>
      <button onClick={handleClick}>
        Her iki state'i güncelle (1 render)
      </button>
    </div>
  );
}

// Ana Demo Component
export default function React18Demo() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>React 18 Özellikleri Demo</h1>
      <hr />
      <FormWithId />
      <hr />
      <SearchWithTransition />
      <hr />
      <DeferredValueExample />
      <hr />
      <BatchingExample />
    </div>
  );
}
