
import Fruit from "./components/Fruit"
import capc2 from  "./assets/capc2.jpg"
import capc3 from  "./assets/capc3.jpg"
import frenchcake6 from  "./assets/capcake4.jpg"
import capcake5 from  "./assets/capcake5.jpg"
import frenchcake1 from  "./assets/frenchcake1.jpg"
import frenchcake2 from  "./assets/frenchcake2.jpg"
import smallcake1 from "./assets/smallcake1.jpg"
import smallcake2 from "./assets/smallcake2.jpg"
import smallcake3 from "./assets/smallcake3.jpg"
import smallcake4 from "./assets/smallcake4.jpg"
import bg2 from "./assets/bg2.jpg"
import frenchcake7 from "./assets/frenchcake7.jpg"

function Home(){
    const Fruits = [
           {
            name:"capcake1",
        imgUrl:capc2,
            price:150,
        },
           {
            name:"capcake2",
          imgUrl:capc3 ,
            price:100,
        },
        
           {
            name:"frenchcake6",
            imgUrl: frenchcake6,
            price:45,
        },
           {
            name:"capcake4",
           imgUrl:capcake5 ,
            price:250,
        },
           {
            name:"frenchcake",
          imgUrl:frenchcake1,
            price:200,
        },
           {
            name:"franchcake",
         imgUrl:frenchcake2,
            price:150,
        },
        {
             name:"smallcake1",
             imgUrl:smallcake1,
             price:"140",
             },
             {
             name:"smallcake2",
             imgUrl:smallcake2,
             price:"180",
             },
              {
                name:"smallcake3",
                imgUrl:smallcake3,
                price:"200",
              },
              {
                name:"smallcake4",
                imgUrl:smallcake4,
                price:"50",
              },
                {
                name:"bg2",
                imgUrl:bg2,
                price:"80",
              },
              {
                name:"frenchcake7",
                imgUrl:frenchcake7,
                price:"20",
              },
    ]
    return(
<div className=" w-full h-fit flex justify-between flex-wrap gap-4 items-center text-center">
{Fruits.map(item=>(
<Fruit  key={item.name} img={item.imgUrl} name={item.name}  qimat={item.price}/>
))}
</div>

    )
}
export default Home;