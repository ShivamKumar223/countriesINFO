import React from 'react';
import { Footers } from "../UI/Footers";
import { Headers } from "../UI/Headers";
import { Outlet } from 'react-router-dom';

export function AppLayout() {
  return (
    <>
    <Headers/>
    <Outlet/>
    <Footers/>
    </>
  )
}
