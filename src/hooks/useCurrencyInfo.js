import {useEffect, useState} from "react"

function useCurrencyInfo(currency){// user should give which currency they want
    const [data, setData] = useState({})
    useEffect(()=>{
        fetch(`https://latest.currency-api.pages.dev/v1/currencies/${currency}.json
`)// jo bi yaha currency ki value pass krugi key value bi meri vahi aaegi 
            .then((res)=>res.json())
            .then((res)=> setData(res[currency]))
            console.log(data);
        },[currency])// dependencies mtlb iss cheez mai agr koi bi change aayega toh mai vapis se api call krugi that means if the currency will change then do everything again
        return data

    }//fetch ka use krke we can do chaining and use .then

    export default useCurrencyInfo;
// Your custom hook useCurrencyInfo():
// Fetches currency data
// Saves it
// Gives it back to the component

// now fetch will come back with a response and that is just the box outer but we want inside readable data that can be done with the help of response.json
// res = closed box
// res.json() = open box → take out the real data from inside
// .then((res) => res.json()) means:
// After you bring the box, open it.

// then next then means ki out of alot of data pick only that data which is the currency user asked for
