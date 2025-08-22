
# React UI Assignment – InputField & DataTable Components  

## 📌 Overview  
This project contains two reusable UI components built with **React, TypeScript, TailwindCSS, and Vite**, documented using **Storybook**.  

- **InputField** – A flexible input component with validation, password toggle, and loading state.  
- **DataTable** – A data table with sorting, row selection, and loading state.  

---

## 🚀 Tech Stack  
- **React 19** + **TypeScript**  
- **Vite** (development server & bundler)  
- **TailwindCSS** (styling)  
- **Storybook 9** (component documentation & testing)  

---

## 📂 Project Structure  
```
src/
 ├── components/
 │   ├── InputField/
 │   │   ├── InputField.tsx
 │   │   └── InputField.stories.tsx
 │   ├── DataTable/
 │   │   ├── DataTable.tsx
 │   │   └── DataTable.stories.tsx
 │
 ├── App.tsx
 ├── main.tsx
 ├── index.css
```

---

## ⚙️ Installation & Setup  

### 1. Clone repo & install dependencies
```sh
npm install
```

### 2. Run development server (Vite)
```sh
npm run dev
```
App will be available at → [http://localhost:5173](http://localhost:5173)

### 3. Run Storybook
```sh
npm run storybook
```
Storybook UI will be available at → [http://localhost:6006](http://localhost:6006)

---

## 🧩 Components  

### 🔹 InputField
Features:  
- Label, placeholder, and helper text  
- Password field with toggle visibility  
- Clear button (allowClear)  
- Loading state (shows spinner)  
- Validation (red border on error)  

### 🔹 DataTable
Features:  
- Column-based rendering  
- Sorting (clickable headers)  
- Row selection with checkboxes (single/multiple)  
- Loading state (spinner)  
- Console logs selected rows  

---

## 📖 Approach  

- **Component-Driven Development**:  
  Each component (`InputField`, `DataTable`) was built in isolation and then integrated into the main app.  

- **InputField**:  
  Implemented as a flexible form control with props for label, value, onChange, placeholder, and validation. Extra features like clear button, password toggle, and loading state make it reusable across forms.  

- **DataTable**:  
  Built with a generic `Column<T>` type so it can render any dataset. Supports sorting, row selection (single/multiple), and a loading state. Console logging of selected rows demonstrates interactivity.  

- **TailwindCSS**:  
  Used for styling with utility classes to ensure clean, scalable design without custom CSS overhead.  

- **Storybook**:  
  Configured for component documentation and interactive testing. Separate `.stories.tsx` files allow trying out various states (loading, password toggle, sorting, etc.) without needing to run the entire app.  

---

## ✅ Assignment Requirements Coverage  
- [x] Two working components (InputField + DataTable)  
- [x] Example usage (`App.tsx` + Storybook stories)  
- [x] Basic documentation (README + approach)  
- [x] Clear folder structure  
- [x] Storybook integration  

---

📌 This project is now **complete **
