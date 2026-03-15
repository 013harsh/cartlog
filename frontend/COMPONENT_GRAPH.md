## Component dependency graph (JSX interlinks)

The following Mermaid flowchart shows how the main JSX files in `frontend/src` interlink (imports, route usage and navigation).

Notes / assumptions:
- Edges represent either a direct import or a navigation/link relationship discovered in the source.
- `UpdateUser.jsx` is currently empty and not referenced by other files.
- `Home.jsx` is imported in `Mainroutes.jsx` but the route for `/` currently renders `Products`.

```mermaid
graph LR
  %% Nodes (file paths abbreviated for readability)
  App["App.jsx"]
  Nav["Component/Nav.jsx"]
  Mainroutes["routes/Mainroutes.jsx"]

  Home["pages/Home.jsx"]
  Products["pages/Products.jsx"]
  Register["pages/Register.jsx"]
  Login["pages/Login.jsx"]
  Cart["pages/Cart.jsx"]

  CreateProduct["pages/admin/CreateProduct.jsx"]
  ProductDetails["pages/admin/ProductDetails.jsx"]

  UserProfile["pages/User/UserProfile.jsx"]
  UpdateUser["pages/User/UpdateUser.jsx (empty)"]

  PageNotFound["Component/PageNotFound.jsx"]

  %% Primary relationships
  App --> Nav
  App --> Mainroutes

  Mainroutes --> Home
  Mainroutes --> Products
  Mainroutes --> Register
  Mainroutes --> Login
  Mainroutes --> CreateProduct
  Mainroutes --> ProductDetails
  Mainroutes --> UserProfile
  Mainroutes --> PageNotFound

  %% Navigation / links inside components
  Nav --> Products
  Nav --> CreateProduct
  Nav --> UserProfile
  Nav --> Login
  Nav --> Home

  Products --> ProductDetails  %% Products links to /Product/:id

  CreateProduct --> Products     %% CreateProduct navigates to '/'
  ProductDetails --> Products    %% ProductDetails navigates to '/'

  UserProfile --> Products       %% UserProfile navigates to '/'
  UserProfile --> Login          %% UserProfile navigates to '/Login' on logout/delete

  Register --> Login
  Login --> Products

  %% Standalone / unused in routes (present in src but not referenced by imports)
  Cart -.-> App
  UpdateUser -.-> UserProfile

  classDef file fill:#111827,stroke:#9CA3AF,color:#fff;
  class App,Nav,Mainroutes,Home,Products,Register,Login,Cart,CreateProduct,ProductDetails,UserProfile,UpdateUser,PageNotFound file;
```

### Expanded graph: Redux store, actions, API and backend

```mermaid
graph LR
  %% UI / Routes
  App["App.jsx"] --> Nav["Component/Nav.jsx"]
  App --> Mainroutes["routes/Mainroutes.jsx"]

  %% Pages
  Products["pages/Products.jsx"]
  ProductDetails["pages/admin/ProductDetails.jsx"]
  CreateProduct["pages/admin/CreateProduct.jsx"]
  UserProfile["pages/User/UserProfile.jsx"]
  Register["pages/Register.jsx"]
  Login["pages/Login.jsx"]

  %% Store / Redux
  Store["Store/Store.jsx"]
  ProductSlice["Store/reducers/ProductSlice.jsx"]
  UserSlice["Store/reducers/UserSlice.jsx"]
  CartSlice["Store/reducers/CartSlice.jsx"]

  productAction["Store/actions/productAction.jsx"]
  userAction["Store/actions/UserAction.jsx"]
  cartAction["Store/actions/cartAction.jsx"]

  %% API and backend
  Axios["api/axiosconfig.jsx"]
  Backend["backend/db.json (json-server)"]

  %% Connections: store composition
  Store --> ProductSlice
  Store --> UserSlice
  Store --> CartSlice

  %% Actions call API
  productAction --> Axios
  userAction --> Axios
  cartAction --> Axios

  %% Axios -> backend
  Axios --> Backend

  %% Components dispatch actions / select state
  App -. dispatch asyncloadProducts .-> productAction
  CreateProduct -. dispatch asyncCreateProduct .-> productAction
  ProductDetails -. dispatch asyncupdateProduct .-> productAction
  Products -. selects productReducer.products .-> ProductSlice

  Register -. dispatch asyncregisterusers .-> userAction
  Login -. dispatch asyncloginusers .-> userAction
  UserProfile -. dispatch asyncupdateusers/asyncdeleteusers/asynclogoutusers .-> userAction
  Nav -. selects userReducer.users .-> UserSlice

  %% Actions update reducers
  productAction -. updates .-> ProductSlice
  userAction -. updates .-> UserSlice
  cartAction -. updates .-> CartSlice

  %% UI navigation links
  Products --> ProductDetails
  CreateProduct --> Products
  ProductDetails --> Products
  UserProfile --> Login


  

  classDef store fill:#0b1220,stroke:#34d399,color:#fff;
  classDef api fill:#041022,stroke:#60a5fa,color:#fff;
  class Store,ProductSlice,UserSlice,CartSlice,productAction,userAction,cartAction store;
  class Axios,Backend api;
```

How to view
- If you use VS Code, install a Mermaid preview extension (e.g. "Markdown Preview Mermaid Support"). Open this file and toggle preview.
- Alternatively, copy the mermaid code block into an online Mermaid live editor to render the diagram.

If you want, I can also:
- Generate a PNG/SVG of this diagram and add it to the repository (requires mermaid CLI or an external renderer).
- Expand the graph to include Store files (actions/reducers) and API modules.

Quick notes on next steps:
- I can update the graph if you want it to reflect runtime/navigation (e.g., which routes require auth) or to include Redux store connections.
