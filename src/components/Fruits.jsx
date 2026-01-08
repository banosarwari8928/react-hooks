 import Fruit from "./Fruit";
 
 export default function Fruits({Fruit}){
    return (
    <div className="h-screen w-full flex justify-between items-center gap-4 flex-wrap p-4 text-center">
        {Fruit.map((singlefruit)=>(
       <Fruit
         name= {singlefruit.name} 
           img = {singlefruit.imgUrl}
         qimat ={singlefruit.price}  />
        ))}
    </div>
    );
 }
