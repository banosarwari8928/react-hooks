import { useMemo, useState } from "react"
export default function App(){
    const [value,setValue] = useState(0);
    const [isDork,setisDork]=useState(false);
    const number = useMemo(()=>{
   return lexpensiveLoading(value);
    },
    [value]
);
    return (
        <div style={
            isDork?{
                backgroundColor:"black",
                color:"white"
            }:{
                backgroundColor:"white",
                color:"black"
            }
        }>
        <input className="border-2 rounded-md " type="number" value={value} onChange={(e)=>setValue(e.target.value)}/>
         <h1>Namber Equals to{number}</h1>
        <button className="border-2 rounded-md  " onClick={()=> setisDork(!isDork)}>Toggle Theme</button>  
</div>

    )
    function  lexpensiveLoading(value){
        console.log("function performance start");
        for(let i=0; i<2000000000; i++){}
        return value;
    }
}