import { useCallback, useEffect, useState } from 'react';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import ProviderCard from './components/ProviderCard.jsx';
import SearchFilter from './components/SearchFilter.jsx';
import { fetchProviders } from './services/api.js';

const normalize = (text) => text.trim().replace(/\s+/g, ' ').toLowerCase();

export default function App() {
  const [providers, setProviders] = useState([]);
  const [status, setStatus] = useState('loading');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const loadProviders = useCallback(async () => {
    setStatus('loading');
    try {
      setProviders(await fetchProviders());
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => { loadProviders(); }, [loadProviders]);

  const query = normalize(search);
  const matches = providers.filter((provider) =>
    (!category || provider.category === category) &&
    [provider.name, provider.category, provider.city].some((value) => normalize(value).includes(query)));
  const categories = [...new Set(providers.map((provider) => provider.category))];

  const clearFilters = () => {
    setSearch('');
    setCategory('');
  };

  return (
    <>
      <Header />
      <main className="container" id="providers">
        <h1>Service providers</h1>
        <p className="intro">Find local help by name, category or city.</p>

        {status === 'loading' && <p className="notice" role="status">Loading providers…</p>}

        {status === 'error' && (
          <div className="notice" role="alert">
            <p>Could not load providers. Check that the backend is running.</p>
            <button type="button" onClick={loadProviders}>Retry</button>
          </div>
        )}

        {status === 'ready' && (
          <>
            <SearchFilter search={search} category={category} categories={categories}
              onSearchChange={setSearch} onCategoryChange={setCategory} onClear={clearFilters} />
            <p className="count" aria-live="polite">
              {matches.length} {matches.length === 1 ? 'provider' : 'providers'} found
            </p>
            {matches.length ? (
              <div className="grid">
                {matches.map((provider) => <ProviderCard key={provider.id} provider={provider} />)}
              </div>
            ) : (
              <p className="notice">No providers match. Try another search or clear the filters.</p>
            )}
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
