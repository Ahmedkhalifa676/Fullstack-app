import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css' // ملف التنسيق العام (اختياري)
import Online from './Online.jsx'
// ربط مكون App بعنصر الـ HTML الذي يحمل المعرف 'root'
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
<Online/>
  </React.StrictMode>,
)
