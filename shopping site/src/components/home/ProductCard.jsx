export default function ProductCard({ title, image }) {

    return (
        <div className="h-64 w-full flex flex-col items-center justify-center bg-white mt-10">
            <img className="w-full h-full object-contain border-1 rounded-xl " src={image} alt="" />
             <div className="p-3 text-center">
             <h1 className="text-black text-center text-sm font-medium line-clamp-2 ">{title}</h1>
           
            </div>
        </div>
    )
}
