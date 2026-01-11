import React from 'react'
import { NavLink } from 'react-router-dom'

export  function ErrorPage() {
  return (
    <>
    <div>Page not found</div>
    <NavLink to="/"><button>Go Home</button></NavLink>
    </>
  )
}
