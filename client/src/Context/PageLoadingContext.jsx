import { createContext, useContext, useState } from "react";

const PageLoadingContext = createContext({
  pageLoading: false,
  setPageLoading: () => {},
});

export function PageLoadingProvider({ children }) {
  const [pageLoading, setPageLoading] = useState(false);

  return (
    <PageLoadingContext.Provider value={{ pageLoading, setPageLoading }}>
      {children}
    </PageLoadingContext.Provider>
  );
}

export const usePageLoading = () => useContext(PageLoadingContext);