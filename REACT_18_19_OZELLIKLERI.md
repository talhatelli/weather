# React 18 ve 19 Yeni Özellikler Rehberi

## 📋 İçindekiler
1. [React 18 Yeni Özellikler](#react-18-yeni-özellikler)
2. [React 19 Yeni Özellikler](#react-19-yeni-özellikler)
3. [React Server Components](#react-server-components)
4. [Örnek Kodlar](#örnek-kodlar)

---

## React 18 Yeni Özellikler

React 18, **14 Mart 2022** tarihinde yayınlandı. Bu versiyonla birlikte birçok önemli özellik eklendi:

### 1. **Concurrent Rendering (Eşzamanlı Render)**
- React'in render işlemini kesintiye uğratabilmesi ve önceliklendirebilmesi
- Daha iyi kullanıcı deneyimi ve performans
- Uzun süren render işlemlerinde UI donmasını önler

### 2. **Automatic Batching (Otomatik Toplu İşleme)**
- Birden fazla state güncellemesi otomatik olarak tek bir render'da birleştirilir
- Önceki versiyonlarda sadece event handler'larda çalışıyordu
- Artık Promise'ler, setTimeout, native event handler'lar ve daha fazlasında çalışıyor

```javascript
// React 18'de otomatik batching
function handleClick() {
  setCount(c => c + 1);
  setFlag(f => !f);
  // Sadece 1 kez render olur (React 17'de 2 kez render olurdu)
}
```

### 3. **Suspense İyileştirmeleri**
- Server-side rendering (SSR) için Suspense desteği
- Daha iyi loading state yönetimi
- Streaming SSR desteği

### 4. **Transitions API**
- Acil olmayan güncellemeleri işaretlemek için `startTransition`
- UI'ın responsive kalmasını sağlar

```javascript
import { startTransition } from 'react';

function handleChange(value) {
  setInputValue(value); // Acil güncelleme
  startTransition(() => {
    setSearchResults(value); // Acil olmayan güncelleme
  });
}
```

### 5. **useDeferredValue Hook**
- Değer güncellemelerini ertelemek için
- Özellikle arama ve filtreleme işlemlerinde kullanışlı

```javascript
import { useDeferredValue } from 'react';

function SearchResults({ query }) {
  const deferredQuery = useDeferredValue(query);
  // deferredQuery değiştiğinde render önceliği düşük olur
}
```

### 6. **useId Hook**
- Server ve client render'ları arasında tutarlı ID'ler oluşturmak için
- Accessibility için önemli

```javascript
import { useId } from 'react';

function MyComponent() {
  const id = useId();
  return <label htmlFor={id}>Label</label>;
}
```

### 7. **useSyncExternalStore Hook**
- External store'lara (Redux, Zustand vb.) abone olmak için
- Concurrent rendering ile uyumlu

### 8. **useInsertionEffect Hook**
- CSS-in-JS kütüphaneleri için optimize edilmiş
- Stil enjeksiyonlarını optimize etmek için

### 9. **Yeni Root API**
- `ReactDOM.render` yerine `createRoot` kullanımı
- Concurrent features'ları etkinleştirir

```javascript
// Eski yöntem (React 17)
ReactDOM.render(<App />, document.getElementById('root'));

// Yeni yöntem (React 18)
import { createRoot } from 'react-dom/client';
const root = createRoot(document.getElementById('root'));
root.render(<App />);
```

---

## React 19 Yeni Özellikler

React 19, **Aralık 2023** tarihinde yayınlandı (RC - Release Candidate). Resmi sürüm 2024'te çıktı.

### 1. **React Compiler**
- Otomatik optimizasyon
- Manuel `useMemo`, `useCallback` kullanımına gerek kalmayabilir
- React'in kendisi optimizasyonları yapar

### 2. **Actions API**
- Form işlemlerini yönetmek için yeni API
- `useActionState` ve `useFormStatus` hook'ları
- Server Actions ile entegre çalışır

```javascript
import { useActionState } from 'react';

async function submitForm(prevState, formData) {
  // Form işleme mantığı
  return { message: 'Başarılı!' };
}

function MyForm() {
  const [state, formAction] = useActionState(submitForm, null);
  return <form action={formAction}>...</form>;
}
```

### 3. **useOptimistic Hook**
- Optimistic UI updates için
- Kullanıcı aksiyonlarını hemen gösterir, arka planda doğrulama yapar

```javascript
import { useOptimistic } from 'react';

function Messages({ messages }) {
  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (state, newMessage) => [...state, newMessage]
  );
  // ...
}
```

### 4. **useFormStatus Hook**
- Form durumunu takip etmek için
- Pending, submitting gibi durumları yönetir

```javascript
import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>Gönder</button>;
}
```

### 5. **Document Metadata Yönetimi**
- `<title>`, `<meta>` gibi tag'leri component içinde yönetebilme
- SEO için önemli

```javascript
function MyPage() {
  return (
    <>
      <title>Sayfa Başlığı</title>
      <meta name="description" content="Açıklama" />
      <div>İçerik</div>
    </>
  );
}
```

### 6. **Ref Olarak Prop Geçirme**
- `ref` artık normal bir prop olarak geçirilebilir
- `forwardRef`'e gerek kalmayabilir

```javascript
// React 19'da
function MyInput({ ref }) {
  return <input ref={ref} />;
}

// React 18'de forwardRef gerekliydi
const MyInput = forwardRef((props, ref) => {
  return <input ref={ref} />;
});
```

### 7. **Context Provider Olarak `use` Hook**
- Context'i provider olmadan kullanabilme
- Daha esnek context kullanımı

### 8. **Gelişmiş Hydration**
- Daha iyi hydration hata mesajları
- Hydration mismatch'leri için daha iyi debugging

---

## React Server Components

### React Server Components Nedir?

**React Server Components (RSC)**, React'in sunucu tarafında çalışan ve client'a JavaScript göndermeyen bir component türüdür. Bu, geleneksel React component'lerinden farklıdır.

### Temel Özellikler:

1. **Sunucuda Çalışır**: Component'ler sunucuda render edilir
2. **Zero JavaScript**: Client'a JavaScript bundle'ı gönderilmez
3. **Doğrudan Veritabanı Erişimi**: Server component'ler doğrudan veritabanına, API'lere erişebilir
4. **Güvenlik**: API key'ler ve hassas bilgiler client'a gönderilmez
5. **Performans**: Daha küçük bundle size, daha hızlı initial load

### Ne Zaman Çıktı?

- **İlk Duyuru**: Aralık 2020 (React Team tarafından)
- **Deneysel Aşama**: 2020-2023 arası
- **Next.js 13 ile**: Kasım 2022'de Next.js 13 ile App Router'da kullanıma sunuldu
- **Resmi Destek**: React 19 ile birlikte daha stabil hale geldi

### Hangi Versiyonlarda Başladı?

- **React 18**: Server Components için temel altyapı hazırlandı (Suspense, streaming SSR)
- **Next.js 13+**: İlk production-ready implementasyon
- **React 19**: Daha iyi entegrasyon ve stabilite

### Server Component vs Client Component

```javascript
// Server Component (varsayılan)
// Dosya: app/ServerComponent.js
async function ServerComponent() {
  // Doğrudan veritabanı sorgusu
  const data = await fetch('https://api.example.com/data');
  const json = await data.json();
  
  return <div>{json.title}</div>;
}

// Client Component (use client direktifi ile)
// Dosya: app/ClientComponent.js
'use client';

import { useState } from 'react';

function ClientComponent() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

### Server Component Kısıtlamaları:

❌ **Kullanamazsınız:**
- `useState`, `useEffect` gibi hook'lar
- Event handler'lar (`onClick`, `onChange` vb.)
- Browser API'leri (`window`, `document` vb.)
- `useContext` (bazı durumlarda)

✅ **Kullanabilirsiniz:**
- `async/await`
- Doğrudan veritabanı sorguları
- Server-side API'ler
- Diğer Server Component'ler

### Next.js'te Server Components

Next.js 13+ App Router ile Server Components varsayılan olarak gelir:

```
app/
  page.js          // Server Component (varsayılan)
  layout.js       // Server Component
  components/
    Server.js     // Server Component
    Client.js     // 'use client' ile Client Component
```

### Örnek Kullanım Senaryosu

```javascript
// app/products/page.js (Server Component)
async function ProductsPage() {
  // Sunucuda çalışır, client'a JS gönderilmez
  const products = await fetch('https://api.example.com/products');
  const data = await products.json();
  
  return (
    <div>
      <h1>Ürünler</h1>
      {data.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

// app/components/ProductCard.jsx
// Client Component - interaktif özellikler için
'use client';

import { useState } from 'react';

function ProductCard({ product }) {
  const [liked, setLiked] = useState(false);
  
  return (
    <div>
      <h2>{product.name}</h2>
      <button onClick={() => setLiked(!liked)}>
        {liked ? '❤️' : '🤍'}
      </button>
    </div>
  );
}
```

### Avantajları:

1. **Daha Küçük Bundle**: Client'a gönderilen JS miktarı azalır
2. **Daha Hızlı Load**: Initial page load daha hızlı
3. **Güvenlik**: Hassas bilgiler client'a gönderilmez
4. **SEO**: Server-side rendering ile daha iyi SEO
5. **Maliyet**: Veritabanı sorguları sunucuda yapılır

### Dezavantajları:

1. **Framework Bağımlılığı**: Şu anda sadece Next.js, Remix gibi framework'lerde tam destek var
2. **Öğrenme Eğrisi**: Yeni bir paradigma, öğrenilmesi gerekiyor
3. **Karmaşıklık**: Server/Client component ayrımını yönetmek karmaşık olabilir

---

## Örnek Kodlar

### React 18 - Concurrent Features Örneği

```javascript
import { useState, useTransition, useDeferredValue } from 'react';

function SearchApp() {
  const [input, setInput] = useState('');
  const [results, setResults] = useState([]);
  const [isPending, startTransition] = useTransition();
  const deferredInput = useDeferredValue(input);
  
  const handleChange = (e) => {
    setInput(e.target.value); // Acil güncelleme
    
    startTransition(() => {
      // Acil olmayan güncelleme
      const filtered = largeList.filter(item => 
        item.includes(e.target.value)
      );
      setResults(filtered);
    });
  };
  
  return (
    <div>
      <input value={input} onChange={handleChange} />
      {isPending && <div>Yükleniyor...</div>}
      <ResultsList results={results} />
    </div>
  );
}
```

### React 19 - Actions API Örneği

```javascript
'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';

async function createUser(prevState, formData) {
  const name = formData.get('name');
  const email = formData.get('email');
  
  // API çağrısı
  const response = await fetch('/api/users', {
    method: 'POST',
    body: JSON.stringify({ name, email }),
  });
  
  if (!response.ok) {
    return { error: 'Kullanıcı oluşturulamadı' };
  }
  
  return { success: true, message: 'Kullanıcı oluşturuldu!' };
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Gönderiliyor...' : 'Gönder'}
    </button>
  );
}

function UserForm() {
  const [state, formAction] = useActionState(createUser, null);
  
  return (
    <form action={formAction}>
      <input name="name" placeholder="İsim" required />
      <input name="email" type="email" placeholder="Email" required />
      <SubmitButton />
      {state?.error && <p className="error">{state.error}</p>}
      {state?.success && <p className="success">{state.message}</p>}
    </form>
  );
}
```

### React Server Components - Next.js Örneği

```javascript
// app/blog/page.js (Server Component)
async function BlogPage() {
  // Sunucuda çalışır
  const posts = await fetch('https://api.example.com/posts', {
    cache: 'no-store' // Her istekte yeni veri
  });
  const data = await posts.json();
  
  return (
    <div>
      <h1>Blog Yazıları</h1>
      {data.map(post => (
        <BlogPost key={post.id} post={post} />
      ))}
    </div>
  );
}

// app/components/BlogPost.jsx (Server Component)
async function BlogPost({ post }) {
  // İç içe server component
  const author = await fetch(`https://api.example.com/authors/${post.authorId}`);
  const authorData = await author.json();
  
  return (
    <article>
      <h2>{post.title}</h2>
      <p>Yazar: {authorData.name}</p>
      <p>{post.content}</p>
      <LikeButton postId={post.id} /> {/* Client Component */}
    </article>
  );
}

// app/components/LikeButton.jsx (Client Component)
'use client';

import { useState } from 'react';

function LikeButton({ postId }) {
  const [liked, setLiked] = useState(false);
  
  const handleLike = async () => {
    await fetch(`/api/posts/${postId}/like`, { method: 'POST' });
    setLiked(true);
  };
  
  return (
    <button onClick={handleLike}>
      {liked ? '❤️ Beğendiniz' : '🤍 Beğen'}
    </button>
  );
}
```

---

## Özet Tablo

| Özellik | React 18 | React 19 | Server Components |
|---------|----------|----------|-------------------|
| **Çıkış Tarihi** | Mart 2022 | Aralık 2023 (RC) | 2020 (Deneysel), 2022 (Next.js) |
| **Concurrent Rendering** | ✅ | ✅ | ✅ |
| **Automatic Batching** | ✅ | ✅ | - |
| **Transitions** | ✅ | ✅ | - |
| **Actions API** | ❌ | ✅ | ✅ (Next.js) |
| **useOptimistic** | ❌ | ✅ | - |
| **React Compiler** | ❌ | ✅ | - |
| **Server Components** | ⚠️ (Temel) | ✅ (Gelişmiş) | ✅ |

---

## Kaynaklar

- [React 18 Release Notes](https://react.dev/blog/2022/03/29/react-v18)
- [React 19 Release Notes](https://react.dev/blog/2024/04/25/react-19)
- [React Server Components RFC](https://github.com/reactjs/rfcs/blob/main/text/0188-server-components.md)
- [Next.js App Router](https://nextjs.org/docs/app)

---

**Not**: Bu dokümantasyon React 18 ve 19'un temel özelliklerini kapsar. Daha detaylı bilgi için resmi React dokümantasyonunu ziyaret edin.
