# Hooks and State Management Demo

A comprehensive Next.js application demonstrating React Hooks, Redux Toolkit state management, and clean architecture patterns.

## 🎯 Features

### Custom Hooks Library
- **useDebounce** - Debounced values for search optimization
- **useLocalStorage** - Persistent state with localStorage sync
- **useFetch** - Data fetching with loading/error states
- **useToggle** - Boolean state management
- **useWindowSize** - Responsive design utilities
- **useIntersectionObserver** - Lazy loading and viewport detection

### Redux State Management
- **Products** - Catalog with filters and memoized selectors
- **Cart** - Shopping cart with mutations and calculations
- **User** - Authentication and profile management  
- **UI** - Global UI state (theme, notifications, modals)

### Performance Optimizations
- React.memo for component memoization
- useMemo for expensive computations
- useCallback for stable function references
- Memoized Redux selectors

### Architecture Highlights
- No prop drilling (Redux + hooks)
- Separation of concerns
- Reusable custom hooks
- TypeScript throughout
- Clean component structure

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit [http://localhost:3000](http://localhost:3000) to see the app.

## 📁 Project Structure

```
my-app/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── layout.tsx    # Root layout with providers
│   │   ├── page.tsx      # Shopping platform home
│   │   └── profile/      # User profile page
│   │  
│   ├── components/       # React components
│   │   ├── cart/         # Shopping cart components
│   │   ├── layout/       # Header, footer, etc.
│   │   ├── products/     # Product catalog components
│   │   ├── providers/    # Theme and store providers
│   │   ├── ui/           # Shared UI components
│   │   └── user/         # User-related components
│   │
│   ├── hooks/            # Custom React hooks
│   │   ├── useDebounce.ts
│   │   ├── useLocalStorage.ts
│   │   ├── useFetch.ts
│   │   ├── useToggle.ts
│   │   ├── useWindowSize.ts
│   │   └── useIntersectionObserver.ts
│   │
│   ├── store/            # Redux store
│   │   ├── slices/       # Redux slices
│   │   │   ├── cartSlice.ts
│   │   │   ├── productsSlice.ts
│   │   │   ├── uiSlice.ts
│   │   │   └── userSlice.ts
│   │   ├── store.ts      # Store configuration
│   │   ├── hooks.ts      # Typed Redux hooks
│   │   └── StoreProvider.tsx
│   │
│   ├── types/            # TypeScript definitions
│   │   └── index.ts
│   │
│   └── lib/              # Utilities and data
│       └── data/
│           └── products.ts
│
└── package.json
```

## 💡 Hook Usage Examples

### useDebounce
```typescript
const [searchTerm, setSearchTerm] = useState('');
const debouncedSearch = useDebounce(searchTerm, 300);

useEffect(() => {
  // API call with debounced value
  fetchResults(debouncedSearch);
}, [debouncedSearch]);
```

### useLocalStorage
```typescript
const [theme, setTheme] = useLocalStorage('theme', 'light');

// Automatically syncs with localStorage
setTheme('dark');
```

### useToggle
```typescript
const [isOpen, { toggle, setTrue, setFalse }] = useToggle(false);

<Button onClick={toggle}>Toggle Modal</Button>
<Modal open={isOpen} onClose={setFalse} />
```

## 🔧 Redux Patterns

### Memoized Selectors
```typescript
export const selectFilteredProducts = createSelector(
  [selectProducts, selectFilters],
  (products, filters) => {
    return products.filter(product => {
      // Filtering logic
    });
  }
);
```

### Typed Hooks
```typescript
// Instead of useDispatch and useSelector
import { useAppDispatch, useAppSelector } from '@/store/hooks';

const dispatch = useAppDispatch();
const cart = useAppSelector(selectCartItems);
```

## 🎨 Key Components

- **ProductList** - Grid of products with sorting and filtering
- **ProductFilters** - Search and filter controls with useDebounce
- **ShoppingCart** - Drawer with cart items and totals
- **UserProfile** - Form with useReducer for complex state
- **Header** - App bar with cart badge and theme toggle

## 🏗️ Architecture Decisions

### Why Redux?
- Centralized state for cart, products, and user
- Dev tools for debugging
- Memoized selectors for performance
- Predictable state updates

### Why Custom Hooks?
- Reusable logic across components
- Cleaner component code
- Easier testing
- Better separation of concerns

### No Prop Drilling
All shared state accessed via:
- Redux hooks (useAppSelector/useAppDispatch)
- Custom hooks (useLocalStorage, etc.)
- Context providers (Theme)

## 📚 Learning Resources

- [React Hooks Documentation](https://react.dev/reference/react)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Next.js App Router](https://nextjs.org/docs)
- [Material-UI](https://mui.com/)

## 🎓 Concepts Demonstrated

1. **useState** - Local component state
2. **useEffect** - Side effects and cleanup
3. **useReducer** - Complex state logic (UserProfile)
4. **useMemo** - Memoized values (sorted products)
5. **useCallback** - Memoized callbacks (event handlers)
6. **Custom Hooks** - Reusable stateful logic
7. **Redux** - Global state management
8. **TypeScript** - Type safety throughout

## 📝 License

MIT
