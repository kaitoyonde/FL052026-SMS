import React from 'react';
import { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  cartQty: number;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, cartQty, onAddToCart }: ProductCardProps) {
  return (
    <article 
      className="group border border-[#EAEAEA] bg-white flex flex-col justify-between transition-all duration-200 hover:border-sms-red hover:shadow-sm"
      style={{ borderRadius: '0px' }}
    >
      {/* Top Segment: Photo & Label Tags */}
      <div>
        {/* Image Segment */}
        <div className="relative aspect-square w-full bg-stone-100 overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          
          {/* Subdued status badge if out of stock */}
          {!product.inStock && (
            <div className="absolute top-3 left-3 bg-white/90 border border-[#E02424]/35 text-[#E02424] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider">
              Indent / Out of Stock
            </div>
          )}
        </div>

        {/* Info Block */}
        <div className="p-5 flex flex-col space-y-2 text-left">
          
          {/* Simple category and subcategory string */}
          <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">
            {product.category} &middot; {product.subCategory}
          </span>

          {/* Title */}
          <h4 className="text-base font-bold text-sms-dark-charcoal leading-snug group-hover:text-sms-red transition-colors">
            {product.title}
          </h4>

          {/* Description */}
          <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {/* Clean Price Segment */}
          <div className="pt-2 flex items-baseline gap-1.5">
            <span className="text-lg font-bold text-sms-red">
              Rp {product.price}
            </span>
            <span className="text-[10px] font-bold text-stone-400 uppercase">
              / {product.unit}
            </span>
          </div>

        </div>
      </div>

      {/* Action Button Segment (Add to Cart / Indent) */}
      <div className="p-5 pt-0">
        <button
          onClick={() => product.inStock && onAddToCart(product)}
          disabled={!product.inStock}
          className={`w-full text-[10px] font-bold uppercase tracking-wider py-2.5 transition-colors cursor-pointer ${
            !product.inStock 
              ? 'bg-stone-100 text-stone-400 cursor-not-allowed border border-stone-200'
              : cartQty > 0
                ? 'bg-sms-red hover:bg-black text-white'
                : 'bg-sms-charcoal hover:bg-sms-red text-white'
          }`}
          style={{ borderRadius: '0px' }}
        >
          {!product.inStock 
            ? 'Indent' 
            : cartQty > 0 
              ? `Add to Cart (${cartQty})` 
              : 'Add to Cart'
          }
        </button>
      </div>

    </article>
  );
}
