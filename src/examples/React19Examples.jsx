import React, { useState, useOptimistic } from 'react';

/**
 * React 19 Özelliklerini Gösteren Örnek Component'ler
 * Not: React 19 henüz tam olarak yayınlanmadığı için,
 * bazı özellikler henüz mevcut olmayabilir.
 */

// 1. useOptimistic Hook Örneği (React 19)
export function OptimisticTodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'React öğren', completed: false },
    { id: 2, text: 'Proje yap', completed: false },
  ]);
  
  const [optimisticTodos, addOptimisticTodo] = useOptimistic(
    todos,
    (state, newTodo) => [...state, { ...newTodo, pending: true }]
  );
  
  const handleAddTodo = async (text) => {
    const newTodo = { id: Date.now(), text, completed: false };
    
    // Optimistic update - hemen göster
    addOptimisticTodo(newTodo);
    
    // Simüle edilmiş API çağrısı
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Gerçek state güncellemesi
    setTodos(prev => [...prev, newTodo]);
  };
  
  return (
    <div style={{ padding: '20px' }}>
      <h2>useOptimistic Örneği (React 19)</h2>
      <TodoForm onAdd={handleAddTodo} />
      <ul>
        {optimisticTodos.map(todo => (
          <li key={todo.id} style={{ 
            opacity: todo.pending ? 0.6 : 1,
            fontStyle: todo.pending ? 'italic' : 'normal'
          }}>
            {todo.text} {todo.pending && '(Ekleniyor...)'}
          </li>
        ))}
      </ul>
    </div>
  );
}

function TodoForm({ onAdd }) {
  const [text, setText] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text);
      setText('');
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Yeni görev ekle..."
        style={{ padding: '8px', marginRight: '10px' }}
      />
      <button type="submit">Ekle</button>
    </form>
  );
}

// 2. Ref as Prop Örneği (React 19)
export function RefAsPropExample() {
  const inputRef = React.useRef(null);
  
  const handleFocus = () => {
    inputRef.current?.focus();
  };
  
  return (
    <div style={{ padding: '20px' }}>
      <h2>Ref as Prop Örneği (React 19)</h2>
      <CustomInput ref={inputRef} placeholder="React 19'da ref prop olarak geçirilebilir" />
      <button onClick={handleFocus} style={{ marginTop: '10px' }}>
        Input'a Odaklan
      </button>
    </div>
  );
}

// React 19'da forwardRef'e gerek yok
const CustomInput = React.forwardRef(({ placeholder, ...props }, ref) => {
  return (
    <input
      ref={ref}
      placeholder={placeholder}
      style={{ padding: '10px', width: '300px' }}
      {...props}
    />
  );
});

CustomInput.displayName = 'CustomInput';

// 3. Document Metadata Örneği (React 19 - Next.js benzeri)
export function MetadataExample() {
  // React 19'da component içinde metadata yönetimi
  React.useEffect(() => {
    document.title = 'React 19 Metadata Örneği';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'React 19 yeni özellikleri');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'React 19 yeni özellikleri';
      document.head.appendChild(meta);
    }
  }, []);
  
  return (
    <div style={{ padding: '20px' }}>
      <h2>Document Metadata Örneği</h2>
      <p>Sayfa başlığı ve meta açıklaması güncellendi.</p>
      <p>Tarayıcı sekmesine bakın!</p>
    </div>
  );
}

// Ana Demo Component
export default function React19Demo() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>React 19 Özellikleri Demo</h1>
      <p style={{ color: 'orange' }}>
        ⚠️ Not: React 19 bazı özellikler henüz tam olarak yayınlanmadı.
        Bu örnekler konsept olarak gösterilmiştir.
      </p>
      <hr />
      <OptimisticTodoList />
      <hr />
      <RefAsPropExample />
      <hr />
      <MetadataExample />
    </div>
  );
}
