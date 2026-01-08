
export default function Fruit({img,name,qimat}){
    return(
        <div className=" w-[20%] h-[270px] bg-stone-500 hover:bg-stone-400 shadow-3xl shadow-stone-200  text-white rounded-md p-4 gap-6">
            <img src={img} className="h-[80%] w-full rounded" alt="" />
    <h1 className="text-2xl  font-bold">{name}</h1>
    <h1>{qimat}AFG</h1>
        </div>
    );
}
