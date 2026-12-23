import React from "react";

function ProductCard({ products }) {
  return (
    <article className="group relative overflow-hidden rounded-xl bg-white shadow-xs ring-1 ring-gray-200 transition-shadow hover:shadow-lg has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-indigo-600">
      {/* Product Image */}
      <div className="bg-gray-100">
        <img
          alt={products.name}
          src={products.image}
          className="aspect-square w-full object-cover"
        />
      </div>

      {/* Product Information */}
      <div className="p-4">
        <h3 className="text-sm font-medium text-gray-900">
          <a
            href="#"
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {products.title}
            {products.colorCount}
          </a>
        </h3>

        {/* Product Colors */}
        <div className="mt-2 flex items-center gap-2">
          <div className="flex -space-x-1" aria-hidden="true">
            {products.colors.map((color, index) => (
              <span
                key={index}
                style={{ backgroundColor: color }}
                className="size-4 rounded-full ring-1 ring-gray-950/15"
              ></span>
            ))}
          </div>

          <p className="text-sm text-gray-600">
            {products.colors.length} colors
          </p>
        </div>

        {/* Product Price */}
        <p className="mt-2 text-base font-semibold text-gray-900">
          ${products.price.toFixed(2)}
        </p>
      </div>
    </article>
  );
}

export default ProductCard;
