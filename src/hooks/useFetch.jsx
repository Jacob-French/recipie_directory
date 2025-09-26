import { useState, useEffect } from "react"

export const useFetch = function(url){
  const [data, setData] = useState(null)
  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    
    const fetchData = async () => {
      setIsPending(true)

      try{
        const res = await fetch(url, {signal: controller.signal})
        if(! res.ok){
          throw new Error(res.statusText)
        }
        const json = await res.json()

        setIsPending(false)
        setData(json)
        setError(null)
      }
      catch(err){
        if(err.name === "AbortError"){
          console.log("the fetch was aborted")
        }
        setError("I am disinclined to acquiesce your request.")
        console.log("Error: ", err.message)
        setIsPending(false)
      }
      
    }

    fetchData()

    return () => {
      controller.abort()
    }
  }, [url])

  return {data, isPending, error}
}