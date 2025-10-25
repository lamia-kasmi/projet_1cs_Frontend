import React from 'react'
import { Link } from 'react-router-dom'
function Sidebar() {
  return (
    <div>
        <Link  to="/admin/emploi" >RemplieEmploi </Link>
        <Link to="/admin/register"> ajouter enseignant</Link>
    </div>
  )
}

export default Sidebar