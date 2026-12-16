"use client";

import { createContext, useContext } from 'react';

const ManageSessionContext = createContext(null);

export function ManageSessionProvider({ session, children }) {
  return (
    <ManageSessionContext.Provider value={session}>
      {children}
    </ManageSessionContext.Provider>
  );
}

/** Phiên của khu vực quản lý: { roles, isAdmin, isStaff, email, userId }. */
export function useManageSession() {
  const ctx = useContext(ManageSessionContext);
  if (!ctx) {
    throw new Error('useManageSession phải được gọi bên trong ManageShell');
  }
  return ctx;
}
