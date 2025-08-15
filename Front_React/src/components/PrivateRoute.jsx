import React from "react";
import { Navigate, Outlet } from "react-router-dom";

export default function PrivateRoute() {
  // Здесь ты берёшь данные об авторизации
  // Например, токен из localStorage или из Redux
  const isAuthenticated = Boolean(localStorage.getItem("token"));

  // Если авторизован — показываем контент, иначе — на /login
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}
