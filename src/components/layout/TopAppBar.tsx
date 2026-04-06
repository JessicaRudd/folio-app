import React from "react";

export function TopAppBar() {
  return (
    <header className="docked full-width top-0 sticky z-40 bg-surface/80 backdrop-blur-xl flex justify-between items-center px-12 py-6">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-sm">
            search
          </span>
          <input
            className="w-full bg-surface-container-low border-none focus:ring-1 focus:ring-primary text-sm pl-10 rounded-full py-2 transition-all outline-none"
            placeholder="Search entries..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-6">
        <button className="text-on-surface hover:opacity-70 transition-opacity">
          <span className="material-symbols-outlined" data-icon="tune">
            tune
          </span>
        </button>
        <button className="text-on-surface hover:opacity-70 transition-opacity">
          <span className="material-symbols-outlined" data-icon="settings">
            settings
          </span>
        </button>
        <div className="h-8 w-8 rounded-full bg-surface-container-highest overflow-hidden">
          <img
            className="w-full h-full object-cover"
            alt="User profile"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBw0P8f9n44Y_hDrSUcLUO-jfTvsb02XleWYqe2Bj8hrQK5EJOMzVoNlQG5ouHrdK-Leq3RJNTW8aXUnfX-Fwek-cswavJTVph322cLCV5QeFrzPveJp0CwCNsKJQt2O_dNQYPcVpFnpiCiQWM1RAZoQT-aGqhJLhACYPCAVEXutpJLossS7SvZ7S74QyAMNZEnzYY4NntE9-XUeO5nU9p9wP4xfCiPvivz4zgy76YDTJdP8DlV0Vnir9Q3kF_TH4DMw_CBXnaCi331"
          />
        </div>
      </div>
    </header>
  );
}
