import React from 'react';

const gridClasses = (count) => {
  if (count === 1) return 'max-w-md mx-auto';
  if (count === 2) return 'md:grid-cols-2 max-w-4xl mx-auto';
  return 'md:grid-cols-3';
};

/**
 * Price cards side by side, filled in through the CMS (`prijzen` on the activity pages).
 */
const PriceBlocks = ({ prices }) => {
  // Skip cards that were added in the CMS but left empty
  const blocks = (prices?.blokken || []).filter(
    (block) => block && (block.title || block.price || block.items?.some(Boolean))
  );
  if (blocks.length === 0) return null;

  return (
    <div>
      {prices.title && (
        <h2 className="text-3xl md:text-4xl font-vat text-vat-red mb-12 text-center">
          {prices.title}
        </h2>
      )}

      <div className={`grid gap-12 ${gridClasses(blocks.length)}`}>
        {blocks.map((block, index) => {
          const items = (block.items || []).filter(Boolean);

          return (
            <div key={index} className="bg-white p-8 rounded-xl shadow-soft border border-gray-100">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-vat text-vat-green mb-3">
                  {block.title}
                </h3>
                {block.hours && (
                  <p className="text-lg font-vat_smalltext text-vat-smalltext">
                    {block.hours}
                  </p>
                )}
                {block.price && (
                  <p className="text-2xl font-vat text-vat-bigtext mt-2">
                    {block.price}
                  </p>
                )}
              </div>

              {items.length > 0 && (
                <div className="border-t border-gray-200 pt-6">
                  {block.list_title && (
                    <p className="font-vat text-vat-mediumtext mb-4 text-center text-lg">
                      {block.list_title}
                    </p>
                  )}
                  <div className="space-y-3">
                    {items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-start">
                        <span className="text-vat-green mr-4 text-lg">•</span>
                        <span className="font-vat_smalltext text-vat-smalltext text-base mt-0.5">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {prices.note && (
        <p className="text-lg font-vat_smalltext text-vat-green mt-4">
          {prices.note}
        </p>
      )}
    </div>
  );
};

export default PriceBlocks;
