# Coffee Admin Portal

A React-based Single Page Application (SPA) for managing an e-commerce coffee store. This administrator portal allows you to view, add, and edit coffee products with a modern, responsive interface.

## Features

- **Landing Page**: Welcome page displaying store information
- **Product Management**: View all products in a searchable grid layout
- **Add Products**: Form to add new coffee products with validation
- **Edit Products**: Update product details including name, description, origin, and price
- **Search Functionality**: Real-time search to filter products by name, description, or origin
- **Responsive Design**: Mobile-friendly interface that works on all screen sizes
- **CRUD Operations**: Full Create, Read, Update (PATCH) operations via REST API
- **Client-Side Routing**: Navigation between pages using React Router
- **State Management**: Advanced React hooks including useState, useId, useContext, useRef, and custom hooks
- **Testing**: Comprehensive test suite using Vitest and React Testing Library

## Tech Stack

- **React 19.2.0**: UI library
- **React Router DOM 7.9.6**: Client-side routing
- **Vite 7.2.4**: Build tool and development server
- **Vitest 4.0.13**: Testing framework
- **React Testing Library**: Component testing utilities
- **JSON Server**: Mock REST API backend

## Project Structure

```
coffee-admin-portal/
├── db.json                 # Mock database (JSON Server)
├── src/
│   ├── components/         # React components
│   │   ├── Navigation.jsx
│   │   ├── LandingPage.jsx
│   │   ├── ProductsList.jsx
│   │   ├── ProductForm.jsx
│   │   ├── ProductDetail.jsx
│   │   └── __tests__/      # Component tests
│   ├── hooks/              # Custom React hooks
│   │   ├── useProducts.js
│   │   ├── useStoreInfo.js
│   │   └── __tests__/      # Hook tests
│   ├── context/            # React Context providers
│   │   └── StoreContext.jsx
│   ├── styles/             # Component-specific CSS
│   │   ├── Navigation.css
│   │   ├── LandingPage.css
│   │   ├── ProductForm.css
│   │   ├── ProductsList.css
│   │   └── ProductDetail.css
│   ├── test/               # Test setup
│   │   └── setup.js
│   ├── App.jsx             # Main app component with routing
│   ├── main.jsx            # Application entry point
│   ├── App.css             # Global app styles
│   └── index.css           # Base styles
└── package.json
```

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

### Installation

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd coffee-admin-portal
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the JSON Server** (mock backend):
   ```bash
   npm run server
   ```
   This will start the JSON Server on `http://localhost:3000`

4. **Start the development server** (in a new terminal):
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

5. **Run tests** (optional):
   ```bash
   npm test
   ```

## Usage

### Starting the Application

1. **Terminal 1**: Start the JSON Server
   ```bash
   npm run server
   ```

2. **Terminal 2**: Start the React development server
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

### Available Routes

- `/` - Landing page with store information
- `/products` - List of all products with search functionality
- `/add-product` - Form to add a new product
- `/products/:id` - Product detail page with edit functionality

### Adding a Product

1. Navigate to "Add Product" from the navigation menu
2. Fill in the product details:
   - Product Name (required)
   - Description (required)
   - Origin (required)
   - Price (required, must be a positive number)
3. Click "Add Product" to save

### Editing a Product

1. Navigate to the Products page
2. Click on any product card
3. Click the "Edit Product" button
4. Modify the fields as needed
5. Click "Save Changes" to update

### Searching Products

1. Navigate to the Products page
2. Type in the search box to filter products by:
   - Product name
   - Description
   - Origin

## API Endpoints

The application uses JSON Server which provides the following endpoints:

- `GET /coffee` - Fetch all products
- `POST /coffee` - Create a new product
- `PATCH /coffee/:id` - Update a product
- `GET /store_info` - Fetch store information

## React Hooks Used

### Standard Hooks

- **useState**: Local component state management
- **useEffect**: Side effects and data fetching
- **useContext**: Accessing store context
- **useId**: Generating unique IDs for form inputs
- **useRef**: Managing abort controllers for API requests
- **useMemo**: Optimizing search filtering performance
- **useParams**: Accessing route parameters
- **useNavigate**: Programmatic navigation
- **useLocation**: Accessing current route location

### Custom Hooks

- **useProducts**: Manages product data fetching, creation, and updates
- **useStoreInfo**: Fetches store information

## Testing

The project includes comprehensive tests for:

- Component rendering
- User interactions (form submissions, button clicks)
- Routing navigation
- Data fetching and CRUD operations
- Search functionality
- Error handling

### Running Tests

```bash
# Run tests once
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with UI
npm run test:ui
```

## Known Limitations

1. **No Delete Functionality**: The DELETE operation is implemented in the `useProducts` hook but not exposed in the UI. This can be easily added if needed.

2. **No Authentication**: The application does not include user authentication. In a production environment, authentication should be implemented.

3. **No Image Upload**: Product images are not supported. The data model can be extended to include image URLs.

4. **Local Storage Only**: Data persistence relies on JSON Server, which stores data in memory. Restarting the server will reset data unless using the `--watch` flag with a file.

5. **No Form Validation on Edit**: While basic validation exists, more advanced validation (e.g., price ranges, character limits) could be added.

## Development Notes

### Code Comments

The codebase includes comprehensive comments explaining:
- Component purposes and functionality
- Hook implementations and usage
- Complex logic and state management
- API interactions

### State Management Strategy

- **Local State**: Component-specific state using `useState`
- **Context API**: Store information shared across components
- **Custom Hooks**: Reusable data fetching and manipulation logic
- **URL State**: Route parameters for product details

### Responsive Design

The application uses CSS Grid and Flexbox for responsive layouts:
- Mobile: Single column layouts, stacked navigation
- Tablet: 2-column grids where appropriate
- Desktop: Multi-column grids and side-by-side layouts

## Future Enhancements

- Add product deletion functionality
- Implement user authentication
- Add product image uploads
- Include pagination for large product lists
- Add sorting and filtering options
- Implement form validation with visual feedback
- Add loading skeletons for better UX
- Include error boundaries for better error handling

## Contributing

This is a learning project. Feel free to fork and experiment with additional features!

## License

This project is created for educational purposes.

## Author

Created as part of a React development course summative assessment.
