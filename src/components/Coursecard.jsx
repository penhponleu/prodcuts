function Coursecard({ title, desc, price, images }) {
  return (
    <div>
      <div className="flex h-[280px] w-full border border-amber-600 shadow-sm hover:scale-105 rounded-md p-4 gap-4 bg-white">
        <img
          src={images}
          alt={title}
          className="h-full w-1/2 object-contain rounded-md"
        />

        <div className="flex flex-col justify-center gap-3">
          <h2 className="text-xl font-bold text-orange-700">{title}</h2>

          <p>{desc}</p>

          <span className="font-bold text-green-700">Price: ${price}</span>
        </div>
      </div>
    </div>
  );
}

export default Coursecard;
