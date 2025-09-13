/* eslint-disable react-refresh/only-export-components */
import React, {createContext, useState, useEffect, useContext} from "react"
import {fetchAssets} from "../api";

const ProgressContext = createContext({
  assets: [],
  progress: 0,
  addAsset: () => {
  },
  toggleStatus: () => {
  },
})

export function ProgressContextProvider({children}) {
  const [assets, setAssets] = useState([])
  const [progress, setProgress] = useState(0)

  function countProgress(assets) {
    if (assets.length === 0) return 0;
    const completed = assets.filter(a => a.status).length
    return Math.round((completed / assets.length) * 100)
  }

  useEffect(() => {
    fetchAssets().then(fetchedAssets => {
      const data = fetchedAssets.result || []; // достаём массив
      setAssets(data);
      setProgress(countProgress(data));
    });
  }, []);


  function addAsset(newAsset) {
    setAssets(prev => {
      const updated = [...prev, newAsset]
      setProgress(countProgress(updated))
      return updated
    })
  }

  function toggleStatus(index) {
    setAssets(prev => {
      const updated = [...prev];
      updated[index] = {...updated[index], status: !updated[index].status};
      setProgress(countProgress(updated));
      return updated;
    });
  }

  return (
    <ProgressContext.Provider
      value={{
        assets,
        progress,
        addAsset,
        toggleStatus
      }}
    >
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  return useContext(ProgressContext)
}




