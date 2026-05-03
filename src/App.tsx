import React, { useState } from 'react'

export default function App() {
  const [user] = useState({ name: 'Admin', role: 'admin' })

  return (
    <div style={{ padding: 20 }}>
      <h1>Secure DAM Admin</h1>
      <p>User: {user.name} ({user.role})</p>

      <section>
        <h2>Assets</h2>
        <ul>
          <li>video_001.mp4 (preview only, watermark enabled)</li>
          <li>image_002.png</li>
        </ul>
      </section>

      <section>
        <h2>Audit Logs</h2>
        <ul>
          <li>Admin viewed video_001.mp4</li>
          <li>Admin attempted download (blocked)</li>
        </ul>
      </section>
    </div>
  )
}
